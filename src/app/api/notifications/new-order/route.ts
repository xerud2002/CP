import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { FieldValue } from 'firebase-admin/firestore';
import { adminAuth, adminDb } from '@/lib/firebaseAdmin';
import { countries, serviceTypes } from '@/lib/constants';

export const runtime = 'nodejs';

const SITE_URL = 'https://curierulperfect.com';
const MAX_RECIPIENTS = 200;

const normalize = (value: unknown) => String(value ?? '').toLowerCase().trim();

function countryName(value: unknown) {
  const v = normalize(value);
  return countries.find(c => c.code.toLowerCase() === v || c.name.toLowerCase() === v)?.name ?? String(value ?? '');
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]!));
}

export async function POST(request: NextRequest) {
  const token = request.headers.get('authorization')?.match(/^Bearer (.+)$/)?.[1];
  if (!token) return NextResponse.json({ error: 'Neautorizat.' }, { status: 401 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Date invalide.' }, { status: 400 });
  }
  const orderId = (body as { orderId?: unknown })?.orderId;
  if (typeof orderId !== 'string' || !/^[A-Za-z0-9]{10,40}$/.test(orderId)) {
    return NextResponse.json({ error: 'Date invalide.' }, { status: 400 });
  }

  let uid: string;
  try {
    ({ uid } = await adminAuth().verifyIdToken(token));
  } catch {
    return NextResponse.json({ error: 'Neautorizat.' }, { status: 401 });
  }

  try {
    const db = adminDb();
    const orderRef = db.collection('comenzi').doc(orderId);

    // Claim the order atomically so each order triggers notifications only once
    const order = await db.runTransaction(async tx => {
      const snap = await tx.get(orderRef);
      const data = snap.data();
      if (!data || data.uid_client !== uid || data.couriersNotifiedAt) return null;
      tx.update(orderRef, { couriersNotifiedAt: FieldValue.serverTimestamp() });
      return data;
    });
    if (!order) return NextResponse.json({ success: true, sent: 0 });

    const service = normalize(order.serviciu);
    const couriers = await db.collection('users')
      .where('role', '==', 'curier')
      .where('verified', '==', true)
      .get();

    const recipients = couriers.docs
      .map(d => d.data())
      .filter(c =>
        typeof c.email === 'string' && c.email.includes('@') &&
        c.notificariComenziNoi !== false &&
        Array.isArray(c.serviciiOferite) &&
        c.serviciiOferite.some((s: unknown) => normalize(s) === service))
      .slice(0, MAX_RECIPIENTS)
      .map(c => c.email as string);

    if (recipients.length === 0) return NextResponse.json({ success: true, sent: 0 });

    const user = process.env.SMTP_OFFERS_USER || process.env.SMTP_USER;
    const pass = process.env.SMTP_OFFERS_PASSWORD || process.env.SMTP_PASSWORD;
    if (!process.env.SMTP_HOST || !user || !pass) {
      console.error('New-order notifications skipped: SMTP not configured');
      return NextResponse.json({ success: true, sent: 0 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '465'),
      secure: true,
      auth: { user, pass },
      pool: true,
      connectionTimeout: 10000,
      greetingTimeout: 10000,
    });

    const serviceLabel = serviceTypes.find(s => s.id === service)?.value ?? String(order.serviciu ?? '');
    const from = [order.oras_ridicare, countryName(order.tara_ridicare)].filter(Boolean).join(', ');
    const to = [order.oras_livrare, countryName(order.tara_livrare)].filter(Boolean).join(', ');
    const route = `${from} → ${to}`;
    const fromName = process.env.EMAIL_OFFERS_FROM_NAME || process.env.EMAIL_FROM_NAME || 'Curierul Perfect';
    const fromAddress = process.env.EMAIL_OFFERS_FROM || process.env.EMAIL_FROM || user;

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #0f172a;">
        <h2 style="color: #f97316;">Cerere nouă de transport</h2>
        <p><strong>Serviciu:</strong> ${escapeHtml(serviceLabel)}<br><strong>Rută:</strong> ${escapeHtml(route)}</p>
        <p>Vezi detaliile și contactează clientul din panoul de curier:</p>
        <p><a href="${SITE_URL}/dashboard/curier" style="display:inline-block;background:#f97316;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;">Deschide comenzile</a></p>
        <p style="font-size:12px;color:#64748b;">Primești acest email pentru că ești curier verificat pe Curierul Perfect și oferi acest serviciu. Poți dezactiva notificările din Profil &gt; Notificări email.</p>
      </div>`;

    let sent = 0;
    for (const email of recipients) {
      try {
        await transporter.sendMail({
          from: `"${fromName}" <${fromAddress}>`,
          to: email,
          subject: `Cerere nouă: ${serviceLabel} · ${route}`,
          html,
        });
        sent++;
      } catch (error) {
        console.error('New-order notification failed for one recipient:', error);
      }
    }
    transporter.close();
    return NextResponse.json({ success: true, sent });
  } catch (error) {
    console.error('New-order notification error:', error);
    return NextResponse.json({ error: 'Eroare la trimiterea notificărilor.' }, { status: 500 });
  }
}
