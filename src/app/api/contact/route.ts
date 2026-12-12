import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const subjectLabels: Record<string, string> = {
  comanda: 'Întrebare despre comandă',
  curier: 'Devin curier partener',
  suport: 'Suport tehnic',
  reclamatie: 'Reclamație',
  facturare: 'Facturare',
  altele: 'Altele',
};

const requestTimes = new Map<string, number[]>();
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 60 * 1000;

function isRateLimited(ip: string, now: number) {
  const recent = (requestTimes.get(ip) || []).filter(time => now - time < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    requestTimes.set(ip, recent);
    return true;
  }
  recent.push(now);
  requestTimes.set(ip, recent);

  if (requestTimes.size >= 10_000 && !requestTimes.has(ip)) {
    for (const [key, times] of requestTimes) {
      if (times.every(time => now - time >= RATE_WINDOW_MS)) requestTimes.delete(key);
    }
    if (requestTimes.size >= 10_000) {
      const oldestKey = requestTimes.keys().next().value;
      if (oldestKey) requestTimes.delete(oldestKey);
    }
  }
  return false;
}

function escapeHtml(value: string) {
  const escaped: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };
  return value.replace(/[&<>"']/g, character => escaped[character]);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json({ error: 'Date invalide.' }, { status: 400 });
    }

    // Honeypot filled or form submitted faster than a human could type it
    if ((typeof body.website === 'string' && body.website.trim()) ||
        (typeof body.elapsedMs === 'number' && body.elapsedMs < 3000)) {
      return NextResponse.json({ error: 'Cerere invalidă.' }, { status: 400 });
    }

    const ip = request.headers.get('x-real-ip') || 'unknown';
    if (isRateLimited(ip, Date.now())) {
      return NextResponse.json({ error: 'Prea multe cereri. Încearcă din nou mai târziu.' }, { status: 429 });
    }

    const fields = ['nume', 'email', 'telefon', 'subiect', 'mesaj'] as const;
    if (fields.some(field => typeof body[field] !== 'string')) {
      return NextResponse.json({ error: 'Date invalide.' }, { status: 400 });
    }

    const nume = body.nume.trim();
    const email = body.email.trim();
    const telefon = body.telefon.trim();
    const subiect = body.subiect.trim();
    const mesaj = body.mesaj.trim();

    if (!nume || !email || !subiect || !mesaj) {
      return NextResponse.json(
        { error: 'Toate câmpurile marcate cu * sunt obligatorii' },
        { status: 400 }
      );
    }
    if (nume.length > 100 || email.length > 254 || telefon.length > 30 ||
        mesaj.length > 5000 || !subjectLabels[subiect]) {
      return NextResponse.json({ error: 'Date invalide sau prea lungi.' }, { status: 400 });
    }

    // Verificare variabile de mediu
    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASSWORD) {
      console.error('Missing SMTP environment variables:', {
        hasHost: !!process.env.SMTP_HOST,
        hasUser: !!process.env.SMTP_USER,
        hasPassword: !!process.env.SMTP_PASSWORD,
      });
      return NextResponse.json(
        { error: 'Configurație email incompletă. Contactează administratorul.' },
        { status: 500 }
      );
    }

    // Email validation
    const emailRegex = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Adresa de email nu este validă' },
        { status: 400 }
      );
    }

    // Configurare transporter SMTP
    const smtpConfig = {
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '465'),
      secure: true, // SSL/TLS direct
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
    };

    if (process.env.NODE_ENV === 'development') {
      console.log('SMTP Config:', {
        host: smtpConfig.host,
        port: smtpConfig.port,
        secure: smtpConfig.secure,
        user: smtpConfig.auth.user,
      });
    }

    const transporter = nodemailer.createTransport(smtpConfig);

    // Mapare subiect pentru email
    const subiectText = subjectLabels[subiect];
    const safeName = escapeHtml(nume);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(telefon);
    const safeMessage = escapeHtml(mesaj).replace(/\r?\n/g, '<br>');

    // Template email pentru admin
    const htmlToAdmin = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #f97316 0%, #ea580c 100%); padding: 30px; text-align: center;">
          <h1 style="color: white; margin: 0;">Mesaj nou din Contact Form</h1>
        </div>
        
        <div style="background: #f8fafc; padding: 30px; border: 1px solid #e2e8f0;">
          <h2 style="color: #0f172a; margin-top: 0;">Detalii mesaj:</h2>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 15px;">
            <p style="margin: 5px 0;"><strong>Nume:</strong> ${safeName}</p>
            <p style="margin: 5px 0;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color: #f97316;">${safeEmail}</a></p>
            ${safePhone ? `<p style="margin: 5px 0;"><strong>Telefon:</strong> ${safePhone}</p>` : ''}
            <p style="margin: 5px 0;"><strong>Subiect:</strong> ${subiectText}</p>
          </div>
          
          <div style="background: white; padding: 20px; border-radius: 8px;">
            <p style="margin: 0 0 10px 0;"><strong>Mesaj:</strong></p>
            <p style="color: #334155; line-height: 1.6; margin: 0;">${safeMessage}</p>
          </div>
        </div>
        
        <div style="background: #0f172a; padding: 20px; text-align: center;">
          <p style="color: #94a3b8; margin: 0; font-size: 12px;">
            Curierul Perfect © ${new Date().getFullYear()} | <a href="https://curierulperfect.com" style="color: #f97316;">curierulperfect.com</a>
          </p>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"${process.env.EMAIL_FROM_NAME}" <${process.env.EMAIL_FROM}>`,
      to: process.env.SMTP_USER, // contact@curierulperfect.com
      subject: `[Contact Form] ${subiectText}`,
      html: htmlToAdmin,
      replyTo: email,
    });

    return NextResponse.json({
      success: true,
      message: 'Mesajul a fost trimis cu succes!',
    });
  } catch (error) {
    console.error('Email send error:', error);
    return NextResponse.json(
      { error: 'Eroare la trimiterea email-ului. Încearcă din nou mai târziu.' },
      { status: 500 }
    );
  }
}
