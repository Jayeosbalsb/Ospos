import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import ReportsClient from './reports-client';
import { salesData, categorySalesData } from '@/lib/data';

export default function ReportsPage() {
  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Reports & Analytics</h2>
          <p className="text-muted-foreground">Visualize your sales data and business performance.</p>
        </div>
        <Button>
          <Download className="mr-2 h-4 w-4" /> Download Reports
        </Button>
      </div>
      <ReportsClient salesData={salesData} categoryData={categorySalesData} />
    </>
  );
}
