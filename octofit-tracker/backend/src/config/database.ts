import mongoose from 'mongoose';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
const db = mongoose.connection;

console.log('[Database] Initiating connection to MongoDB...');
console.log('[Database] Connection string:', connectionString.replace(/:[^:]*@/, ':****@')); // Mask password if present

mongoose
  .connect(connectionString)
  .then(() => {
    console.log('[Database] Successfully connected to octofit_db');
    console.log('[Database] Connection state:', db.readyState);
  })
  .catch((error) => {
    console.error('[Database] Error connecting to octofit_db:', error.message);
    console.error('[Database] Full error:', error);
    process.exit(1);
  });

db.on('error', (error) => {
  console.error('[Database] Connection error:', error.message);
  console.error('[Database] Error details:', error);
});

db.on('disconnected', () => {
  console.warn('[Database] Connection disconnected from MongoDB');
});

db.on('reconnected', () => {
  console.log('[Database] Reconnected to MongoDB');
});

export default db;
