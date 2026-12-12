/**
 * Script to delete archived orders older than 30 days, together with their
 * public projection (comenzi_public) and chat messages (mesaje)
 * Run this script periodically (e.g., daily via cron job or Firebase Functions)
 * 
 * Usage: node scripts/deleteOldArchivedOrders.js
 */

const { Timestamp } = require('firebase-admin/firestore');
const { db } = require('./firebaseAdmin');

async function deleteOldArchivedOrders() {
  console.log('🔍 Starting cleanup of archived orders...');
  
  // Calculate date 30 days ago
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  
  console.log(`📅 Cutoff date: ${thirtyDaysAgo.toISOString()}`);

  try {
    // Query for archived orders older than 30 days
    const snapshot = await db.collection('comenzi')
      .where('archived', '==', true)
      .where('archivedAt', '<', Timestamp.fromDate(thirtyDaysAgo))
      .get();

    if (snapshot.empty) {
      console.log('✅ No archived orders to delete');
      return;
    }

    console.log(`📦 Found ${snapshot.size} orders to delete`);

    // Delete each order with its public projection and chat messages.
    // BulkWriter handles batching/throttling within Firestore limits.
    const writer = db.bulkWriter();
    let totalDeleted = 0;
    let messagesDeleted = 0;

    for (const doc of snapshot.docs) {
      console.log(`Deleting order #${doc.data().orderNumber || doc.id}`);
      const messages = await db.collection('mesaje').where('orderId', '==', doc.id).get();
      messages.docs.forEach(message => writer.delete(message.ref));
      messagesDeleted += messages.size;
      writer.delete(db.collection('comenzi_public').doc(doc.id));
      writer.delete(doc.ref);
      totalDeleted++;
    }

    await writer.close();
    console.log(`Deleted ${messagesDeleted} related messages`);

    console.log(`🎉 Successfully deleted ${totalDeleted} archived orders!`);
  } catch (error) {
    console.error('❌ Error deleting archived orders:', error);
    throw error;
  }
}

// Run the cleanup
deleteOldArchivedOrders()
  .then(() => {
    console.log('✅ Cleanup completed successfully');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Cleanup failed:', error);
    process.exit(1);
  });
