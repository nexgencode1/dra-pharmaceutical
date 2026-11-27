import fs from 'fs';
import path from 'path';
import { getMongoDb } from './mongodb';

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

/**
 * Synchronous local read for immediate server rendering & zero latency
 */
export function getDatabase() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      return null;
    }
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (error) {
    console.error('Error reading db.json:', error);
    return null;
  }
}

/**
 * Synchronous local write + fire-and-forget MongoDB cloud sync if configured
 */
export function saveDatabase(data) {
  try {
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');

    // Async sync to MongoDB in background if MONGODB_URI is provided
    if (process.env.MONGODB_URI) {
      syncToMongoDb(data).catch((err) => {
        console.warn('MongoDB background sync warning:', err.message);
      });
    }

    return true;
  } catch (error) {
    console.error('Error writing to db.json:', error);
    return false;
  }
}

/**
 * Async MongoDB read with fallback to local JSON
 */
export async function getDatabaseAsync() {
  try {
    const mongoDb = await getMongoDb();
    if (mongoDb) {
      const doc = await mongoDb.collection('site_database').findOne({ _id: 'main_db' });
      if (doc && doc.data) {
        // Keep local cache synced
        saveDatabase(doc.data);
        return doc.data;
      }
    }
  } catch (err) {
    console.warn('MongoDB async read failed, using local db.json:', err.message);
  }
  return getDatabase();
}

/**
 * Async MongoDB write and local write
 */
export async function saveDatabaseAsync(data) {
  saveDatabase(data);
  try {
    const mongoDb = await getMongoDb();
    if (mongoDb) {
      await mongoDb.collection('site_database').updateOne(
        { _id: 'main_db' },
        { $set: { data, updatedAt: new Date().toISOString() } },
        { upsert: true }
      );
    }
  } catch (err) {
    console.warn('MongoDB async write failed:', err.message);
  }
  return true;
}

async function syncToMongoDb(data) {
  const mongoDb = await getMongoDb();
  if (!mongoDb) return;
  await mongoDb.collection('site_database').updateOne(
    { _id: 'main_db' },
    { $set: { data, updatedAt: new Date().toISOString() } },
    { upsert: true }
  );
}

export function getProductBySlug(slug) {
  const db = getDatabase();
  if (!db || !db.products) return null;
  return db.products.find((p) => p.slug === slug) || null;
}
