import { NextResponse } from 'next/server';
import type { Transaction } from '@/lib/types';
import mysql from 'mysql2/promise';

// This is a temporary in-memory store for transactions.
// In a real application, this would be your database.
// let transactions: Transaction[] = [...mockTransactions];


const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'your_database_name'
};


export async function GET(request: Request) {
  // --- DATABASE LOGIC (START) ---
  // In a real app, you would fetch transactions from your database here.
  
  try {
    const connection = await mysql.createConnection(dbConfig);
    // Note: Items are stored as a JSON string in the DB, so we may need to parse them.
    // For simplicity, we're returning them as-is. The frontend will need to handle parsing if necessary.
    const [rows] = await connection.execute('SELECT * FROM transactions ORDER BY date DESC');
    await connection.end();
    return NextResponse.json(rows);
  } catch (error) {
    console.error('Database connection failed:', error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
  
  // --- DATABASE LOGIC (END) ---
  
}


export async function POST(request: Request) {
    const newTransactionData = await request.json();

    const transactionId = `txn-${Date.now()}`;
    const transactionDate = new Date().toISOString().split('T')[0];

    // --- DATABASE LOGIC (START) ---
    // In a real app, you would insert the new transaction into your database here.
    
    try {
        const connection = await mysql.createConnection(dbConfig);
        // Example query, adjust table and column names as needed
        const query = 'INSERT INTO transactions (id, date, customerName, total, status, items, discountCode, discountAmount) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
        const values = [
            transactionId,
            transactionDate,
            newTransactionData.customerName,
            newTransactionData.total,
            newTransactionData.status,
            JSON.stringify(newTransactionData.items), // Storing items as JSON string
            newTransactionData.discountCode,
            newTransactionData.discountAmount
        ];
        await connection.execute(query, values);
        await connection.end();
        
        const newTransaction: Transaction = {
            ...newTransactionData,
            id: transactionId,
            date: transactionDate,
        };
        return NextResponse.json(newTransaction, { status: 201 });
    } catch (error) {
        console.error('Database connection failed:', error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
    
    // --- DATABASE LOGIC (END) ---
}
