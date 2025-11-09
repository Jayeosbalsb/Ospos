import { TransactionsTable } from './components';

export default function TransactionsPage() {

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Transactions</h2>
          <p className="text-muted-foreground">View all sales transactions.</p>
        </div>
      </div>
      <TransactionsTable />
    </>
  );
}
