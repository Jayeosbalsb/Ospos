'use client';
import MainLayout from "./main-layout"
import { CartProvider } from '@/hooks/use-cart';
import { InventoryProvider } from '@/hooks/use-inventory.tsx';
import { TransactionsProvider } from "@/hooks/use-transactions.tsx";
import { products, transactions } from '@/lib/data';

export default function AppLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <TransactionsProvider initialTransactions={transactions}>
            <InventoryProvider initialProducts={products}>
                <CartProvider>
                    <MainLayout>
                        {children}
                    </MainLayout>
                </CartProvider>
            </InventoryProvider>
        </TransactionsProvider>
    )
}
