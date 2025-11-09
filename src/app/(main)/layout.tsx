'use client';
import MainLayout from "./main-layout"
import { CartProvider } from '@/hooks/use-cart';
import { InventoryProvider } from '@/hooks/use-inventory.tsx';
import { TransactionsProvider } from "@/hooks/use-transactions.tsx";
import { CustomersProvider } from "@/hooks/use-customers";
import { DiscountsProvider } from "@/hooks/use-discounts";
import { UserProvider } from "@/hooks/use-user";

export default function AppLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <UserProvider>
            <TransactionsProvider>
                <InventoryProvider>
                    <CustomersProvider>
                        <DiscountsProvider>
                            <CartProvider>
                                <MainLayout>
                                    {children}
                                </MainLayout>
                            </CartProvider>
                        </DiscountsProvider>
                    </CustomersProvider>
                </InventoryProvider>
            </TransactionsProvider>
        </UserProvider>
    )
}
