
import { NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

// --- IMPORTANT: CONFIGURE YOUR DATABASE CONNECTION HERE ---
const dbConfig = {
  host: 'localhost', // or '127.0.0.1'
  user: 'root',      // default user for XAMPP
  password: '',      // default password for XAMPP is empty
  database: 'your_database_name' // IMPORTANT: CHANGE THIS TO YOUR ACTUAL DATABASE NAME
};

// GET /api/user - Fetches the current user's data
// For now, we'll hardcode fetching the user with id = 1
export async function GET(request: Request) {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute('SELECT id, name, email FROM users WHERE id = ?', [1]);
    await connection.end();

    if (Array.isArray(rows) && rows.length > 0) {
      return NextResponse.json(rows[0]);
    } else {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }
  } catch (error) {
    console.error('Database Error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

// POST /api/user - Updates the current user's data
// For now, we'll hardcode updating the user with id = 1
export async function POST(request: Request) {
  try {
    const { name, email } = await request.json();

    if (!name || !email) {
      return NextResponse.json({ message: 'Name and email are required' }, { status: 400 });
    }

    const connection = await mysql.createConnection(dbConfig);
    const query = 'UPDATE users SET name = ?, email = ? WHERE id = ?';
    await connection.execute(query, [name, email, 1]);
    await connection.end();

    return NextResponse.json({ message: 'Profile updated successfully' }, { status: 200 });

  } catch (error) {
    console.error('Database Error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
