# Maintenance Scripts

## Delete old archived orders

`deleteOldArchivedOrders.js` permanently deletes orders in `comenzi` with `archived == true` and `archivedAt` older than 30 days.

### Setup

1. Download a Firebase service account key (Firebase Console → Project Settings → Service Accounts → Generate New Private Key).
2. Save it as `serviceAccountKey.json` in the **repository root** (it is git-ignored; never commit it).
3. Install the Admin SDK and run from the repository root:
   ```bash
   npm install --no-save firebase-admin
   node scripts/deleteOldArchivedOrders.js
   ```

Deletions are irreversible. Run it manually or from a scheduled job.

All scripts share `scripts/firebaseAdmin.js` (modular Admin SDK API). If
`serviceAccountKey.json` is absent, it falls back to Application Default
Credentials (`GOOGLE_APPLICATION_CREDENTIALS` or
`gcloud auth application-default login`).

## Migrate redacted public projections

Run both migrations before deploying the Firestore rules that restrict private
profile and order reads. The scripts copy only approved fields; order free text,
names, contact details, and street addresses are excluded.

```bash
npm install --no-save firebase-admin
node scripts/migratePublicOrders.js
node scripts/migratePublicCourierProfiles.js
```

The scripts use the service account key described above and do not print customer data.
