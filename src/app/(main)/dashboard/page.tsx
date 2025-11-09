import {
  DashboardCards,
  RecentTransactions,
} from './components';

export default function DashboardPage() {
  return (
    <div className="grid gap-6">
      <DashboardCards />
      <RecentTransactions />
    </div>
  );
}
