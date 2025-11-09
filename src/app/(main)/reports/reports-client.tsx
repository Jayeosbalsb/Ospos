'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Pie, PieChart, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { useTransactions } from '@/hooks/use-transactions';
import { useMemo } from 'react';
import { categorySalesData as staticCategoryData } from '@/lib/data';

const chartConfig = {
  total: {
    label: 'Total Sales',
  },
  electronics: { label: "Electronics", color: "hsl(var(--chart-1))" },
  audio: { label: "Audio", color: "hsl(var(--chart-2))" },
  accessories: { label: "Accessories", color: "hsl(var(--chart-3))" },
  furniture: { label: "Furniture", color: "hsl(var(--chart-4))" },
  storage: { label: "Storage", color: "hsl(var(--chart-5))" },
};

export default function ReportsClient() {
  const { transactions } = useTransactions();

  const salesData = useMemo(() => {
    const monthlySales: { [key: string]: number } = {
        'Jan': 0, 'Feb': 0, 'Mar': 0, 'Apr': 0, 'May': 0, 'Jun': 0, 
        'Jul': 0, 'Aug': 0, 'Sep': 0, 'Oct': 0, 'Nov': 0, 'Dec': 0
    };
    
    transactions.forEach(t => {
        if(t.status === 'Completed') {
            const month = new Date(t.date).toLocaleString('default', { month: 'short' });
            monthlySales[month] = (monthlySales[month] || 0) + t.total;
        }
    });

    return Object.entries(monthlySales).map(([name, total]) => ({ name, total }));
  }, [transactions]);
  
  // Note: Category data remains static for this example as product categories aren't in transactions.
  const categoryData = staticCategoryData;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Sales Overview</CardTitle>
          <CardDescription>Monthly sales performance for the year.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <ResponsiveContainer>
              <BarChart data={salesData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="name"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <YAxis />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="total" fill="var(--color-primary)" radius={4} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Sales by Category</CardTitle>
          <CardDescription>Breakdown of sales across product categories.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center">
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <ResponsiveContainer>
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} >
                    {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
