import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { isCloudinaryConfigured, uploadBufferToCloudinary } from '../../../lib/cloudinary';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const folder = formData.get('folder') || 'dra-pharmaceutical';

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // 1. If Cloudinary is configured in .env, upload directly to Cloudinary
    if (isCloudinaryConfigured) {
      try {
        const uploadResult = await uploadBufferToCloudinary(buffer, {
          folder: `dra-pharmaceutical/${folder}`,
          resource_type: 'auto',
        });

        return NextResponse.json({
          success: true,
          url: uploadResult.secure_url,
          publicId: uploadResult.public_id,
          provider: 'cloudinary',
          format: uploadResult.format,
          bytes: uploadResult.bytes,
        });
      } catch (cloudErr) {
        console.warn('Cloudinary upload error, falling back to local storage:', cloudErr.message);
      }
    }

    // 2. Fallback: Save securely to /public/uploads/
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    // Sanitize filename
    const originalName = file.name || 'upload.jpg';
    const cleanName = originalName.replace(/[^a-zA-Z0-9.-]/g, '_');
    const filename = `${Date.now()}-${cleanName}`;
    const filePath = path.join(uploadsDir, filename);

    fs.writeFileSync(filePath, buffer);

    const publicUrl = `/uploads/${filename}`;

    return NextResponse.json({
      success: true,
      url: publicUrl,
      provider: 'local',
      filename,
      notice: isCloudinaryConfigured
        ? 'Uploaded locally'
        : 'Uploaded to local storage. (Add Cloudinary credentials in .env for Cloud CDN)',
    });
  } catch (error) {
    console.error('File upload error:', error);
    return NextResponse.json({ error: error.message || 'File upload failed' }, { status: 500 });
  }
}
