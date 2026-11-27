import { NextResponse } from 'next/server';
import { getDatabase, saveDatabase } from '../../../lib/db';

export async function GET() {
  const db = getDatabase();
  return NextResponse.json(db?.products || []);
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      name,
      slug,
      genericName,
      composition,
      category,
      dosageForm,
      packaging,
      shortDesc,
      indications,
      mechanism,
      dosageGuidance,
      storageInstructions,
      seoTitle,
      seoDescription,
      seoKeywords,
      image,
      featured,
    } = body;

    if (!name || !composition) {
      return NextResponse.json(
        { error: 'Product Name and Active Composition are required.' },
        { status: 400 }
      );
    }

    const db = getDatabase();
    if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 500 });

    const safeSlug =
      slug ||
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');

    // Check duplicate slug
    const exists = (db.products || []).some((p) => p.slug === safeSlug);
    if (exists) {
      return NextResponse.json(
        { error: 'A product with this URL slug already exists.' },
        { status: 400 }
      );
    }

    const newProduct = {
      id: `prod-${Date.now()}`,
      slug: safeSlug,
      name: name.trim(),
      genericName: genericName ? genericName.trim() : name.trim(),
      composition: composition.trim(),
      category: category ? category.trim() : 'Pharmaceutical Formulation',
      dosageForm: dosageForm ? dosageForm.trim() : 'Tablet',
      packaging: packaging ? packaging.trim() : '10 x 10 Strip',
      prescriptionRequired: true,
      featured: featured !== undefined ? Boolean(featured) : false,
      image: image || '/images/rx-pad.jpg',
      shortDesc: shortDesc ? shortDesc.trim() : '',
      indications: Array.isArray(indications)
        ? indications
        : typeof indications === 'string'
        ? indications.split('\n').filter(Boolean)
        : [],
      mechanism: mechanism ? mechanism.trim() : '',
      dosageGuidance: dosageGuidance ? dosageGuidance.trim() : 'As directed by physician.',
      storageInstructions: storageInstructions ? storageInstructions.trim() : 'Store in a cool dry place.',
      seoTitle:
        seoTitle ||
        `${name.trim()} - ${composition.trim()} | DRA PHARMACEUTICAL`,
      seoDescription:
        seoDescription ||
        `Buy ${name.trim()} manufactured by DRA PHARMACEUTICAL. ${shortDesc || composition.trim()}`,
      seoKeywords:
        seoKeywords ||
        `${name.trim()}, ${composition.trim()}, DRA Pharmaceutical, Starzac Formulation`,
      updatedAt: new Date().toISOString(),
    };

    db.products = [...(db.products || []), newProduct];
    saveDatabase(db);

    return NextResponse.json({ success: true, product: newProduct }, { status: 201 });
  } catch (err) {
    console.error('Error adding product:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, slug, ...updates } = body;

    const db = getDatabase();
    if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 500 });

    const index = (db.products || []).findIndex(
      (p) => p.id === id || (slug && p.slug === slug)
    );

    if (index === -1) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    if (updates.indications && typeof updates.indications === 'string') {
      updates.indications = updates.indications.split('\n').filter(Boolean);
    }

    db.products[index] = {
      ...db.products[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    saveDatabase(db);

    return NextResponse.json({ success: true, product: db.products[index] });
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const slug = searchParams.get('slug');

    if (!id && !slug) {
      return NextResponse.json({ error: 'ID or slug is required' }, { status: 400 });
    }

    const db = getDatabase();
    if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 500 });

    db.products = (db.products || []).filter(
      (p) => (id ? p.id !== id : true) && (slug ? p.slug !== slug : true)
    );

    saveDatabase(db);

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
