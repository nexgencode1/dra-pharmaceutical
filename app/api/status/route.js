import { NextResponse } from 'next/server';
import { getMongoDb } from '../../../lib/mongodb';
import { isCloudinaryConfigured } from '../../../lib/cloudinary';
import { getDatabase } from '../../../lib/db';

export async function GET() {
  const db = getDatabase();
  const hasMongoUri = Boolean(process.env.MONGODB_URI);
  let mongoStatus = 'not_configured';

  if (hasMongoUri) {
    try {
      const mongo = await getMongoDb();
      if (mongo) {
        mongoStatus = 'connected';
      } else {
        mongoStatus = 'connection_pending';
      }
    } catch (e) {
      mongoStatus = 'connection_error';
    }
  }

  return NextResponse.json({
    status: 'ok',
    environment: process.env.NODE_ENV || 'production',
    database: {
      provider: hasMongoUri ? 'mongodb' : 'local_json',
      mongoConfigured: hasMongoUri,
      mongoStatus,
      localDbFile: 'data/db.json',
      totalProducts: (db?.products || []).length,
      totalInquiries: (db?.inquiries || []).length,
    },
    storage: {
      provider: isCloudinaryConfigured ? 'cloudinary' : 'local_uploads',
      cloudinaryConfigured: isCloudinaryConfigured,
      cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME || null,
      localUploadsDir: 'public/uploads',
    },
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
}
