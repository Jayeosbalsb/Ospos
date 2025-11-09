import { NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

// Example of how you would connect to your XAMPP MySQL database.
// 1. Make sure your XAMPP server is running with Apache and MySQL started.
// 2. Uncomment the import statement for 'mysql2/promise' above.
// 3. Fill in your database connection details below.
// 4. In a real application, these details should be in a .env.local file.


const dbConfig = {
  host: 'localhost', // or '127.0.0.1'
  user: 'root',      // default user for XAMPP
  password: '',      // default password for XAMPP is empty
  database: 'your_database_name' // IMPORTANT: CHANGE THIS TO YOUR ACTUAL DATABASE NAME
};


export async function GET(request: Request) {
  // --- DATABASE CONNECTION (START) ---
  // This is where you would put your database logic.

  try {
    // UNCOMMENT THE FOLLOWING LINES TO CONNECT TO YOUR DATABASE
    
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute('SELECT * FROM products'); // Assuming you have a 'products' table
    await connection.end();
    return NextResponse.json(rows);
    

  } catch (error) {
    console.error('Database connection failed:', error);
    // In case of an error, return an appropriate response
    // For now, we will return an empty array so the app doesn't crash.
    // In a real app, you might want to return an error message.
    return NextResponse.json(
      [],
      { status: 500 }
    );
  }
  // --- DATABASE CONNECTION (END) ---
}
