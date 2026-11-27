import { NextResponse } from 'next/server';
import { getDatabase, saveDatabase } from '../../../lib/db';

export async function GET() {
  const db = getDatabase();
  return NextResponse.json(db || {});
}

export async function POST(request) {
  try {
    const body = await request.json();
    const db = getDatabase();

    if (!db) {
      return NextResponse.json({ error: 'Database unavailable' }, { status: 500 });
    }

    // Direct full database restore option
    if (body.__restoreFullDatabase && body.data) {
      saveDatabase(body.data);
      return NextResponse.json({ success: true, db: body.data });
    }

    // Merge incoming settings sections
    if (body.headOffice) {
      db.headOffice = { ...db.headOffice, ...body.headOffice };
    }
    if (body.manufacturingUnit) {
      db.manufacturingUnit = { ...db.manufacturingUnit, ...body.manufacturingUnit };
    }
    if (body.superStockist) {
      db.superStockist = { ...db.superStockist, ...body.superStockist };
    }
    if (body.executives) {
      db.executives = {
        ...db.executives,
        director: { ...(db.executives?.director || {}), ...(body.executives.director || {}) },
        manager: { ...(db.executives?.manager || {}), ...(body.executives.manager || {}) },
      };
    }
    if (body.company) {
      db.company = { ...db.company, ...body.company };
    }
    if (body.seoSettings) {
      db.seoSettings = { ...db.seoSettings, ...body.seoSettings };
    }
    if (body.heroSlides && Array.isArray(body.heroSlides)) {
      db.heroSlides = body.heroSlides;
    }
    if (body.faqs && Array.isArray(body.faqs)) {
      db.faqs = body.faqs;
    }

    saveDatabase(db);

    return NextResponse.json({ success: true, db });
  } catch (err) {
    console.error('Error saving settings:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
