const admin = require('firebase-admin');
const serviceAccount = require('../serviceAccountKey.json');

admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });

const db = admin.firestore();
const publicFields = [
  'uid_client',
  'orderNumber',
  'serviciu',
  'status',
  'createdAt',
  'timestamp',
  'tara_ridicare',
  'judet_ridicare',
  'tara_livrare',
  'judet_livrare',
  'tip_programare',
  'data_ridicare',
  'data_ridicare_end',
  'greutate',
  'lungime',
  'latime',
  'inaltime',
  'cantitate',
  'tip_vehicul',
  'tip_animal',
  'echipa_necesara',
  'optiuni',
  'tip_ofertanti',
  'max_oferte',
];

async function migratePublicOrders() {
  const orders = await db.collection('comenzi').get();
  let batch = db.batch();
  let writes = 0;
  let migrated = 0;

  for (const orderDoc of orders.docs) {
    const order = orderDoc.data();
    const projection = {
      status: order.status || 'noua',
      archived: order.archived === true,
    };

    for (const field of publicFields) {
      if (order[field] !== undefined) projection[field] = order[field];
    }
    if (Array.isArray(order.dismissedBy)) projection.dismissedBy = order.dismissedBy;

    batch.set(db.collection('comenzi_public').doc(orderDoc.id), projection);
    writes += 1;
    migrated += 1;

    if (writes === 450) {
      await batch.commit();
      batch = db.batch();
      writes = 0;
    }
  }

  if (writes > 0) await batch.commit();
  console.log(`Migrated ${migrated} redacted order projections.`);
}

migratePublicOrders().catch((error) => {
  console.error('Public order migration failed:', error);
  process.exitCode = 1;
});
