'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { customers } from '@/lib/data';
import { DollarSign, Users, Package, History, Eye } from 'lucide-react';
import { useTransactions } from '@/hooks/use-transactions';
import { useInventory } from '@/hooks/use-inventory';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Receipt } from '@/app/(main)/pos/receipt';
import type { Transaction } from '@/lib/types';


const ViewReceiptDialog = ({ transaction, onClose }: { transaction: Transaction, onClose: () => void }) => {
  if (!transaction) return null;

  const subtotal = transaction.items.reduce((acc, item) => acc + (item.price || 0) * item.quantity, 0);
  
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
          onNewOrder={onClose}
          items={receiptItems}
          subtotal={subtotal}
          tax={tax}
          total={total}
          transactionId={transaction.id}
          discountAmount={transaction.discountAmount}
      />
  )
}

const MetricCard = ({ title, value, icon: Icon, change, period }: { title: string, value: string, icon: React.ElementType, change?: string, period?: string }) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      {change && <p className="text-xs text-muted-foreground">{change} {period}</p>}
    </CardContent>
  </Card>
);

export function DashboardCards() {
  const { transactions } = useTransactions();
  const { products } = useInventory();
  
  const totalRevenue = transactions.reduce((acc, t) => t.status === 'Completed' ? acc + t.total : acc, 0);
  const lowStockItems = products.filter(p => p.stock > 0 && p.stock < 10).length;
  const newCustomers = customers.length;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <MetricCard title="Total Revenue" value={`$${totalRevenue.toLocaleString()}`} icon={DollarSign} change="+20.1% from last month" />
      <MetricCard title="New Customers" value={`+${newCustomers}`} icon={Users} change="+180.1% from last month" />
      <MetricCard title="Inventory Alerts" value={`${lowStockItems}`} icon={Package} change="Low stock items" />
      <MetricCard title="All Transactions" value={transactions.length.toString()} icon={History} />
    </div>
  );
}

export function RecentTransactions() {
  const { transactions } = useTransactions();
  const [viewingReceipt, setViewingReceipt] = useState<Transaction | null>(null);

  return (
    <>
        <Card>
        <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>An overview of your most recent sales.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead className="hidden md:table-cell">Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-center">Receipt</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {transactions.slice(0, 5).map((transaction) => (
                <TableRow key={transaction.id}>
                    <TableCell>
                    <div className="font-medium">{transaction.customerName}</div>
                    <div className="hidden text-sm text-muted-foreground md:inline">
                        {customers.find(c => c.name === transaction.customerName)?.email}
                    </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{transaction.date}</TableCell>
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
