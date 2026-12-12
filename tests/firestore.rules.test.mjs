import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { after, before, beforeEach, test } from 'node:test';
import {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} from '@firebase/rules-unit-testing';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';

const projectId = 'demo-curier-rules';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
let testEnv;

before(async () => {
  testEnv = await initializeTestEnvironment({
    projectId,
    firestore: {
      host: '127.0.0.1',
      port: 8080,
      rules: await fs.readFile(path.join(__dirname, '..', 'firestore.rules'), 'utf8'),
    },
  });
});

beforeEach(async () => {
  await testEnv.clearFirestore();
  await testEnv.withSecurityRulesDisabled(async (context) => {
    const db = context.firestore();
    await Promise.all([
      setDoc(doc(db, 'users/client-a'), { uid: 'client-a', role: 'client', verified: false }),
      setDoc(doc(db, 'users/courier-a'), { uid: 'courier-a', role: 'curier', verified: true }),
      setDoc(doc(db, 'users/courier-b'), { uid: 'courier-b', role: 'curier', verified: false }),
      setDoc(doc(db, 'users/admin-a'), { uid: 'admin-a', role: 'admin', verified: false }),
      setDoc(doc(db, 'comenzi/order-a'), {
        uid_client: 'client-a',
        status: 'noua',
        archived: false,
        courierId: '',
        nume: 'Private Client',
        telefon: '+40123456789',
        strada_ridicare: 'Private Street 12',
      }),
      setDoc(doc(db, 'comenzi_public/order-a'), {
        uid_client: 'client-a',
        orderNumber: 123,
        serviciu: 'colete',
        status: 'noua',
        archived: false,
        tara_ridicare: 'ro',
        judet_ridicare: 'Bucuresti',
      }),
      setDoc(doc(db, 'mesaje/message-a'), {
        orderId: 'order-a',
        clientId: 'client-a',
        courierId: 'courier-a',
        senderId: 'courier-a',
        message: 'Hello',
      }),
      setDoc(doc(db, 'profil_curier/courier-a'), {
        firma: 'Example Transport',
        iban: 'RO00EXAMPLE',
      }),
      setDoc(doc(db, 'profil_curier_public/courier-a'), {
        firma: 'Example Transport',
        profileImage: '',
        serviciiOferite: ['colete'],
        nrLivrari: 2,
        verified: true,
      }),
    ]);
  });
});

after(async () => {
  await testEnv.cleanup();
});

test('users cannot read other accounts or grant themselves admin', async () => {
  const clientDb = testEnv.authenticatedContext('client-a').firestore();
  await assertFails(getDoc(doc(clientDb, 'users/courier-a')));
  await assertFails(updateDoc(doc(clientDb, 'users/client-a'), { role: 'admin' }));
});

test('verified couriers can read redacted open orders but not private order details', async () => {
  const courierDb = testEnv.authenticatedContext('courier-a').firestore();
  await assertFails(getDoc(doc(courierDb, 'comenzi/order-a')));

  const openOrders = query(
    collection(courierDb, 'comenzi_public'),
    where('status', '==', 'noua'),
    where('archived', '==', false)
  );
  const snapshot = await assertSucceeds(getDocs(openOrders));
  assert.equal(snapshot.size, 1);
  assert.equal(snapshot.docs[0].data().telefon, undefined);
  assert.equal(snapshot.docs[0].data().strada_ridicare, undefined);
});

test('unverified couriers cannot browse public orders', async () => {
  const courierDb = testEnv.authenticatedContext('courier-b').firestore();
  await assertFails(getDoc(doc(courierDb, 'comenzi_public/order-a')));
});

test('clients cannot read another courier thread or private courier profile', async () => {
  const otherCourierDb = testEnv.authenticatedContext('courier-b').firestore();
  await assertFails(getDoc(doc(otherCourierDb, 'mesaje/message-a')));
  await assertFails(getDoc(doc(otherCourierDb, 'profil_curier/courier-a')));
});

test('client can atomically create a private order and a redacted projection', async () => {
  const clientDb = testEnv.authenticatedContext('client-a').firestore();
  const batch = writeBatch(clientDb);
  batch.set(doc(clientDb, 'comenzi/order-b'), {
    uid_client: 'client-a',
    status: 'noua',
    nume: 'Private Client',
    telefon: '+40123456789',
    strada_ridicare: 'Private Street 12',
  });
  batch.set(doc(clientDb, 'comenzi_public/order-b'), {
    uid_client: 'client-a',
    orderNumber: 124,
    serviciu: 'colete',
    status: 'noua',
    archived: false,
    tara_ridicare: 'ro',
  });
  await assertSucceeds(batch.commit());

  const courierDb = testEnv.authenticatedContext('courier-a').firestore();
  const publicOrder = await assertSucceeds(getDoc(doc(courierDb, 'comenzi_public/order-b')));
  assert.equal(publicOrder.data().telefon, undefined);
  assert.equal(publicOrder.data().strada_ridicare, undefined);
});

test('client cannot add contact details to a public order projection', async () => {
  const clientDb = testEnv.authenticatedContext('client-a').firestore();
  await assertFails(setDoc(doc(clientDb, 'comenzi_public/order-b'), {
    uid_client: 'client-a',
    status: 'noua',
    archived: false,
    telefon: '+40123456789',
  }));
});
