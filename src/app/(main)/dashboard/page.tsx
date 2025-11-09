import {
  NavCards,
  MetricCards,
  SalesOverview,
  RecentActivities,
  LowStockAlert,
} from './components';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-4xl font-bold tracking-tight">Admin Dashboard</h1>
      <NavCards />
      <MetricCards />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
            <SalesOverview />
        </div>
        <RecentActivities />
      </div>
      <LowStockAlert />
    </div>
  );
}
