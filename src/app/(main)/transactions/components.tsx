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
import { useTransactions } from '@/hooks/use-transactions';
import type { Transaction } from '@/lib/types';
import { Receipt } from '@/app/(main)/pos/receipt';

export function TransactionsTable() {
  const { transactions } = useTransactions();
  const [viewingReceipt, setViewingReceipt] = useState<Transaction | null>(null);

  const ViewReceiptDialog = ({ transaction, onClose }: { transaction: Transaction, onClose: () => void }) => {
    const subtotal = transaction.items.reduce((acc, item) => acc + (item.price || 0) * item.quantity, 0);
    
    // Recalculate tax and total if discount was applied
    let total = transaction.total;
    let tax;
    if (transaction.discountAmount) {
        tax = (subtotal - transaction.discountAmount) * 0.08;
    } else {
        tax = subtotal * 0.08;
    }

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
            discountAmount={transaction.discountAmount}
        />
    )
  }
  
  const sortedTransactions = [...transactions].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());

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
                <TableHead>Discount</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedTransactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-mono">{transaction.id}</TableCell>
                  <TableCell>{transaction.customerName}</TableCell>
                  <TableCell>{transaction.date}</TableCell>
                  <TableCell>{transaction.discountCode || 'N/A'}</TableCell>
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
