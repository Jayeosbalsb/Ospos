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
import { customers, products, transactions } from '@/lib/data';
import { DollarSign, Users, Package, Activity } from 'lucide-react';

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
  const totalRevenue = transactions.reduce((acc, t) => t.status === 'Completed' ? acc + t.total : acc, 0);
  const lowStockItems = products.filter(p => p.stock > 0 && p.stock < 10).length;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <MetricCard title="Total Revenue" value={`$${totalRevenue.toLocaleString()}`} icon={DollarSign} change="+20.1% from last month" />
      <MetricCard title="New Customers" value={`+${customers.length}`} icon={Users} change="+180.1% from last month" />
      <MetricCard title="Inventory Alerts" value={`${lowStockItems}`} icon={Package} change="Low stock items" />
      <MetricCard title="Active Now" value="+573" icon={Activity} change="+201 since last hour" />
    </div>
  );
}

export function RecentTransactions() {
  return (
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
              <TableHead className="hidden sm:table-cell">Status</TableHead>
              <TableHead className="hidden md:table-cell">Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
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
                <TableCell className="hidden sm:table-cell">
                  <Badge variant={transaction.status === 'Completed' ? 'default' : transaction.status === 'Pending' ? 'secondary' : 'destructive'} className="capitalize">
                    {transaction.status}
                  </Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">{transaction.date}</TableCell>
                <TableCell className="text-right">${transaction.total.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
