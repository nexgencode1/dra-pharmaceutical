import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const options = {
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 5000,
};

let client;
let clientPromise;

if (process.env.MONGODB_URI) {
  if (process.env.NODE_ENV === 'development') {
    // In development mode, use a global variable to preserve connection across HMR
    if (!global._mongoClientPromise) {
      client = new MongoClient(uri, options);
      global._mongoClientPromise = client.connect();
    }
    clientPromise = global._mongoClientPromise;
  } else {
    // In production mode, standard client connection
    client = new MongoClient(uri, options);
    clientPromise = client.connect();
  }
} else {
  clientPromise = null;
}

export default clientPromise;

export async function getMongoDb() {
  if (!clientPromise) return null;
  try {
    const connectedClient = await clientPromise;
    const dbName = process.env.MONGODB_DB_NAME || 'dra_pharmaceutical';
    return connectedClient.db(dbName);
  } catch (error) {
    console.warn('⚠️ MongoDB connection warning (Falling back to local storage):', error.message);
    return null;
  }
}
