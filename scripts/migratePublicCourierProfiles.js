const admin = require('firebase-admin');
const serviceAccount = require('../serviceAccountKey.json');

admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });

const db = admin.firestore();

async function migratePublicCourierProfiles() {
  const [profiles, users] = await Promise.all([
    db.collection('profil_curier').get(),
    db.collection('users').get(),
  ]);
  const usersById = new Map(users.docs.map((user) => [user.id, user.data()]));
  let batch = db.batch();
  let writes = 0;
  let migrated = 0;

  for (const profileDoc of profiles.docs) {
    const profile = profileDoc.data();
    const user = usersById.get(profileDoc.id) || {};
    const services = Array.isArray(user.serviciiOferite)
      ? user.serviciiOferite.filter((service) => typeof service === 'string')
      : Array.isArray(profile.serviciiOferite)
        ? profile.serviciiOferite.filter((service) => typeof service === 'string')
        : [];
    const publicProfile = {
      firma: typeof profile.firma === 'string' ? profile.firma : '',
      profileImage: typeof profile.profileImage === 'string' ? profile.profileImage : '',
      serviciiOferite: services,
      nrLivrari: typeof profile.nrLivrari === 'number' ? profile.nrLivrari : 0,
      verified: user.verified === true,
    };

    batch.set(db.collection('profil_curier_public').doc(profileDoc.id), publicProfile);
    writes += 1;
    migrated += 1;

    if (writes === 450) {
      await batch.commit();
      batch = db.batch();
      writes = 0;
    }
  }

  if (writes > 0) await batch.commit();
  console.log(`Migrated ${migrated} courier profile projections.`);
}

migratePublicCourierProfiles().catch((error) => {
  console.error('Public courier profile migration failed:', error);
  process.exitCode = 1;
});
