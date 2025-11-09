'use client';

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Eye } from 'lucide-react';
import { transactions } from '@/lib/data';
import type { Transaction } from '@/lib/types';
import { Receipt } from '@/app/(main)/pos/receipt';

const TransactionReceipt = ({ transaction }: { transaction: Transaction }) => {
    const subtotal = transaction.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const tax = subtotal * 0.08; // Assuming 8% tax
    
    // The total from the transaction data might already include tax.
    // If not, it should be calculated as subtotal + tax.
    // Here, we trust the transaction.total.
    const total = transaction.total;
  
    // Adapt CartItem-like structure for the receipt
    const receiptItems = transaction.items.map(item => ({
        product: {
            id: item.productId,
            name: item.name,
            price: item.price,
            // These fields are not needed for receipt but are part of Product type
            category: '',
            stock: 0,
            sku: ''
        },
        quantity: item.quantity
    }));
  
    return (
      <Receipt
        isOpen={true}
        onClose={() => {}}
        onNewOrder={() => {}} // This button will be hidden for this view
        items={receiptItems}
        subtotal={subtotal}
        tax={tax}
        total={total}
        transactionId={transaction.id}
      />
    );
};


export function TransactionsTable() {
  const [viewingReceipt, setViewingReceipt] = useState<Transaction | null>(null);

  // A bit of a hack to make the existing receipt component work for viewing old transactions.
  // In a real app, you might have a different component or mode for this.
  const ViewReceiptDialog = ({ transaction, onClose }: { transaction: Transaction, onClose: () => void }) => {
    const subtotal = transaction.items.reduce((acc, item) => acc + (item.price || 0) * item.quantity, 0);
    const tax = subtotal * 0.08;
    const total = transaction.total;
    const receiptItems = transaction.items.map(item => ({
        product: {
            id: item.productId,
            name: item.name || 'Unknown Product',
            price: item.price || 0,
            category: '', stock: 0, sku: ''
        },
        quantity: item.quantity
    }));

    return (
        <Receipt
            isOpen={!!transaction}
            onClose={onClose}
            onNewOrder={onClose} // "New Order" button will just close the dialog
            items={receiptItems}
            subtotal={subtotal}
            tax={tax}
            total={total}
            transactionId={transaction.id}
        />
    )
  }

  return (
    <>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transaction ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-mono">{transaction.id}</TableCell>
                  <TableCell>{transaction.customerName}</TableCell>
                  <TableCell>{transaction.date}</TableCell>
                  <TableCell className="text-right">${transaction.total.toFixed(2)}</TableCell>
                  <TableCell className="text-center">
                    <Button variant="ghost" size="icon" onClick={() => setViewingReceipt(transaction)}>
                      <Eye className="h-4 w-4" />
                      <span className="sr-only">View Receipt</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      {viewingReceipt && (
        <ViewReceiptDialog 
            transaction={viewingReceipt}
            onClose={() => setViewingReceipt(null)}
        />
      )}
    </>
  );
}
