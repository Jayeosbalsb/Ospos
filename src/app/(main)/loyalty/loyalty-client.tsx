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
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
  } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Gift } from 'lucide-react';
import type { Customer } from '@/lib/types';
import { useToast } from "@/hooks/use-toast";

const rewards = [
    { id: 'reward-1', name: 'Free Coffee', points: 100 },
    { id: 'reward-2', name: '$5 Discount', points: 500 },
    { id: 'reward-3', name: '20% Off Next Purchase', points: 1000 },
];

export default function LoyaltyClient({ initialCustomers }: { initialCustomers: Customer[] }) {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [isRewardsOpen, setRewardsOpen] = useState(false);
  const { toast } = useToast();

  const handleRedeem = (rewardPoints: number) => {
    const customerId = (document.getElementById('customerId') as HTMLInputElement)?.value;
    if (!customerId) {
        toast({ title: "Error", description: "Please enter a customer ID.", variant: "destructive" });
        return;
    }
    
    const customerIndex = customers.findIndex(c => c.id === customerId);

    if (customerIndex === -1) {
        toast({ title: "Error", description: "Customer not found.", variant: "destructive" });
        return;
    }

    const customer = customers[customerIndex];
    if (customer.points < rewardPoints) {
        toast({ title: "Error", description: "Not enough points.", variant: "destructive" });
        return;
    }
    
    const updatedCustomers = [...customers];
    updatedCustomers[customerIndex] = { ...customer, points: customer.points - rewardPoints };
    setCustomers(updatedCustomers);
    
    toast({ title: "Success", description: `Redeemed reward for ${customer.name}.` });
    setRewardsOpen(false);
  }

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Loyalty Program</h2>
          <p className="text-muted-foreground">Manage your customer loyalty members.</p>
        </div>
        <Button onClick={() => setRewardsOpen(true)}>
            <Gift className="mr-2 h-4 w-4" /> View Rewards
        </Button>
      </div>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead className="text-right">Points</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell className="font-mono">{customer.id}</TableCell>
                  <TableCell className="font-medium">{customer.name}</TableCell>
                  <TableCell className="text-right">{customer.points.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isRewardsOpen} onOpenChange={setRewardsOpen}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Redeem Rewards</DialogTitle>
                <DialogDescription>Select a reward and enter a customer ID to redeem points.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
                <div className="space-y-2">
                    <Label htmlFor="customerId">Customer ID</Label>
                    <Input id="customerId" placeholder="e.g., cust-1" />
                </div>
                <Card>
                    <CardContent className="pt-6 space-y-4">
                        {rewards.map(reward => (
                            <div key={reward.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted">
                                <div>
                                    <p className="font-semibold">{reward.name}</p>
                                    <p className="text-sm text-muted-foreground">{reward.points} points</p>
                                </div>
                                <Button size="sm" onClick={() => handleRedeem(reward.points)}>Redeem</Button>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
