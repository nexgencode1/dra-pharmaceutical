import { NextResponse } from 'next/server';
import { getDatabase, saveDatabase } from '../../../lib/db';

export async function GET() {
  const db = getDatabase();
  return NextResponse.json(db?.inquiries || []);
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, phone, email, subject, message, city, productSlug, productName } = body;

    if (!name || !phone) {
      return NextResponse.json(
        { error: 'Name and Phone number are required.' },
        { status: 400 }
      );
    }

    const db = getDatabase();
    if (!db) {
      return NextResponse.json(
        { error: 'Database unavailable' },
        { status: 500 }
      );
    }

    const newInquiry = {
      id: `inq-${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      email: email ? email.trim() : '',
      city: city ? city.trim() : '',
      subject: subject || 'General Inquiry',
      message: message ? message.trim() : '',
      productSlug: productSlug || '',
      productName: productName || '',
      status: 'New',
      createdAt: new Date().toISOString(),
    };

    db.inquiries = [newInquiry, ...(db.inquiries || [])];
    saveDatabase(db);

    return NextResponse.json({ success: true, inquiry: newInquiry }, { status: 201 });
  } catch (err) {
    console.error('Error creating inquiry:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    const db = getDatabase();
    if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 500 });

    db.inquiries = (db.inquiries || []).filter((inq) => inq.id !== id);
    saveDatabase(db);

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function PATCH(request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    const db = getDatabase();
    if (!db) return NextResponse.json({ error: 'Database unavailable' }, { status: 500 });

    const inq = (db.inquiries || []).find((i) => i.id === id);
    if (inq) {
      inq.status = status || inq.status;
      saveDatabase(db);
      return NextResponse.json({ success: true, inquiry: inq });
    }

    return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 });
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
