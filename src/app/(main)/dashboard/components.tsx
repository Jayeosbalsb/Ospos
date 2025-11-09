
'use client';

import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from '@/components/ui/table';
import { useTransactions } from '@/hooks/use-transactions';
import { useInventory } from '@/hooks/use-inventory';
import { useCustomers } from '@/hooks/use-customers';
import { Boxes, ShoppingCart, Percent, BarChart, Users, Package, AlertTriangle, TrendingUp, DollarSign } from 'lucide-react';
import { Bar, BarChart as RechartsBarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { useState, useEffect } from 'react';


const navCardItems = [
    { href: "/inventory", icon: Boxes, title: "Inventory", description: "Stock & products" },
    { href: "/pos", icon: ShoppingCart, title: "POS System", description: "Point of Sale" },
    { href: "/discounts", icon: Percent, title: "Discounts", description: "Manage promotions" },
    { href: "/reports", icon: BarChart, title: "Reports", description: "Sales analytics" },
];

export function NavCards() {
    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {navCardItems.map(item => (
                <Link href={item.href} key={item.title}>
                    <Card className="hover:border-primary transition-colors">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
                            <item.icon className="h-5 w-5 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <p className="text-xs text-muted-foreground">{item.description}</p>
                        </CardContent>
                    </Card>
                </Link>
            ))}
        </div>
    );
}


const MetricCard = ({ title, value, icon: Icon, color }: { title: string, value: string, icon: React.ElementType, color: string }) => (
    <Card className="relative overflow-hidden">
        <div className={`absolute left-0 top-0 h-full w-1 ${color}`}></div>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 pl-4">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <Icon className="h-6 w-6 text-muted-foreground" />
        </CardHeader>
        <CardContent className="pl-4">
            <div className="text-2xl font-bold">{value}</div>
        </CardContent>
    </Card>
);

export function MetricCards() {
  const { transactions } = useTransactions();
  const { products } = useInventory();
  const { customers } = useCustomers();
  const [todaysSales, setTodaysSales] = useState(0);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const salesToday = transactions
      .filter(t => t.date === today && t.status === 'Completed')
      .reduce((acc, t) => acc + t.total, 0);
    setTodaysSales(salesToday);
  }, [transactions]);
  
  const totalRevenue = transactions.reduce((acc, t) => t.status === 'Completed' ? acc + t.total : acc, 0);
  const newCustomers = customers.length;
  const totalProducts = products.length;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(amount);
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <MetricCard title="Today's Sales" value={formatCurrency(todaysSales)} icon={DollarSign} color="bg-green-500" />
      <MetricCard title="Customers" value={newCustomers.toString()} icon={Users} color="bg-blue-500" />
      <MetricCard title="Products" value={totalProducts.toString()} icon={Package} color="bg-red-500" />
      <MetricCard title="Total Revenue" value={formatCurrency(totalRevenue)} icon={TrendingUp} color="bg-yellow-500" />
    </div>
  );
}

export function SalesOverview() {
    const { transactions } = useTransactions();
    const [salesData, setSalesData] = useState<Record<string, number>>({});

    useEffect(() => {
        const data = transactions.reduce((acc, t) => {
            const day = new Date(t.date).toLocaleDateString('en-US', { weekday: 'short' });
            acc[day] = (acc[day] || 0) + t.total;
            return acc;
        }, {} as Record<string, number>);
        setSalesData(data);
    }, [transactions]);

    const chartData = Object.entries(salesData).map(([name, sales]) => ({ name, sales }));
    
    if (chartData.length === 0) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Sales Overview</CardTitle>
                </CardHeader>
                <CardContent className="h-[300px] flex items-center justify-center">
                    <div className="text-center">
                        <BarChart className="h-12 w-12 text-muted-foreground mx-auto" />
                        <p className="mt-4 text-muted-foreground">Sales Chart Visualization</p>
                        <p className="text-sm text-muted-foreground">No sales data for the last 7 days.</p>
                    </div>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Sales Overview</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <RechartsBarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="sales" fill="hsl(var(--primary))" />
                    </RechartsBarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}

export function RecentActivities() {
    const { transactions } = useTransactions();
    const { products } = useInventory();
    const lowStockProduct = products.find(p => p.stock < 10);

    const activities = [
        transactions.length > 0 && {
            title: 'New sale completed',
            details: `Transaction #${transactions[0].id.substring(0,5)}`
        },
        lowStockProduct && {
            title: 'Low stock alert',
            details: `Product "${lowStockProduct.name}"`
        },
        {
            title: 'New discount created',
            details: 'Summer Sale 15%'
        },
        {
            title: 'Loyalty points redeemed',
            details: 'Customer: John D.'
        }
    ].filter(Boolean);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent Activities</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableBody>
                        {activities.slice(0, 4).map((activity, index) => (
                            <TableRow key={index} className={index < activities.length -1 ? 'border-b' : ''}>
                                <TableCell className="p-3">
                                    <div className="font-medium">{activity?.title}</div>
                                    <div className="text-sm text-muted-foreground">{activity?.details}</div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}

export function LowStockAlert() {
    const { products } = useInventory();
    const lowStockItems = products.filter(p => p.stock > 0 && p.stock < 10);

    if (lowStockItems.length === 0) return null;

    return (
        <Alert className="bg-yellow-100 border-yellow-300 text-yellow-800">
            <AlertTriangle className="h-4 w-4 !text-yellow-800" />
            <AlertTitle>Low Stock Alert</AlertTitle>
            <AlertDescription>
                {lowStockItems.length} {lowStockItems.length > 1 ? 'items are' : 'item is'} running low on stock and need reordering.
            </AlertDescription>
        </Alert>
    )
}
