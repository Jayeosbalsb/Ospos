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
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import type { Customer } from '@/lib/types';

export default function LoyaltyClient({ initialCustomers }: { initialCustomers: Customer[] }) {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);

  const getTierBadge = (tier: Customer['tier']) => {
    switch (tier) {
      case 'Gold':
        return <Badge className="bg-yellow-500 text-black">{tier}</Badge>;
      case 'Silver':
        return <Badge className="bg-gray-400 text-black">{tier}</Badge>;
      case 'Bronze':
        return <Badge className="bg-orange-700">{tier}</Badge>;
      default:
        return <Badge>{tier}</Badge>;
    }
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Loyalty Program</h2>
          <p className="text-muted-foreground">Manage your customer loyalty members.</p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Customer
        </Button>
      </div>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Tier</TableHead>
                <TableHead className="text-right">Points</TableHead>
                <TableHead className="hidden md:table-cell">Join Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell className="font-medium">{customer.name}</TableCell>
                  <TableCell>{customer.email}</TableCell>
                  <TableCell>{getTierBadge(customer.tier)}</TableCell>
                  <TableCell className="text-right">{customer.points.toLocaleString()}</TableCell>
                  <TableCell className="hidden md:table-cell">{customer.joinDate}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
