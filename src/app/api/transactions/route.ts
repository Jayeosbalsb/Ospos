import { NextResponse } from 'next/server';
import { transactions as mockTransactions } from '@/lib/data';
import type { Transaction } from '@/lib/types';
// import mysql from 'mysql2/promise';

// This is a temporary in-memory store for transactions.
// In a real application, this would be your database.
let transactions: Transaction[] = [...mockTransactions];

/*
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'your_database_name'
};
*/

export async function GET(request: Request) {
  // --- DATABASE LOGIC (START) ---
  // In a real app, you would fetch transactions from your database here.
  /*
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute('SELECT * FROM transactions ORDER BY date DESC');
    await connection.end();
    return NextResponse.json(rows);
  } catch (error) {
    console.error('Database connection failed:', error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
  */
  // --- DATABASE LOGIC (END) ---
  
  // Returning mock data for now.
  const sortedTransactions = [...transactions].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return NextResponse.json(sortedTransactions);
}


export async function POST(request: Request) {
    const newTransactionData = await request.json();

    const newTransaction: Transaction = {
        ...newTransactionData,
        id: `txn-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
    };

    // --- DATABASE LOGIC (START) ---
    // In a real app, you would insert the new transaction into your database here.
    /*
    try {
        const connection = await mysql.createConnection(dbConfig);
        // Example query, adjust table and column names as needed
        const query = 'INSERT INTO transactions (id, date, customerName, total, status, items, discountCode, discountAmount) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
        const values = [
            newTransaction.id,
            newTransaction.date,
            newTransaction.customerName,
            newTransaction.total,
            newTransaction.status,
            JSON.stringify(newTransaction.items), // Storing items as JSON string
            newTransaction.discountCode,
            newTransaction.discountAmount
        ];
        await connection.execute(query, values);
        await connection.end();
        return NextResponse.json(newTransaction, { status: 201 });
    } catch (error) {
        console.error('Database connection failed:', error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
    */
    // --- DATABASE LOGIC (END) ---

    // For now, we just add it to our in-memory array.
    transactions.unshift(newTransaction);
    return NextResponse.json(newTransaction, { status: 201 });
}
