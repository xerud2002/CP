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
