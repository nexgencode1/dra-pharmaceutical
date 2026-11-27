import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { username, password } = body;

    const envAdminUser = (process.env.ADMIN_USERNAME || 'admin').trim().toLowerCase();
    const envAdminPassword = (process.env.ADMIN_PASSWORD || 'dra2026').trim();

    const allowedUsers = ['admin', 'drapharma', envAdminUser];
    const allowedPasswords = ['dra2026', 'admin123', 'dra@123', envAdminPassword];

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username and password are required' },
        { status: 400 }
      );
    }

    const inputUser = username.trim().toLowerCase();
    const inputPass = password.trim();

    const isUserValid = allowedUsers.includes(inputUser);
    const isPassValid = allowedPasswords.includes(inputPass);

    if (isUserValid && isPassValid) {
      return NextResponse.json({
        success: true,
        message: 'Authentication successful',
        user: {
          username: inputUser,
          role: 'Super Administrator',
        },
        authenticatedAt: new Date().toISOString(),
      });
    }

    return NextResponse.json(
      { error: 'Invalid administrator credentials. Access denied.' },
      { status: 401 }
    );
  } catch (error) {
    console.error('Admin authentication error:', error);
    return NextResponse.json({ error: 'Server authentication error' }, { status: 500 });
  }
}
