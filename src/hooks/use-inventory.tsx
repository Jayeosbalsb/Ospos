'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Product } from '@/lib/types';

interface InventoryContextType {
    products: Product[];
    addProduct: (product: Omit<Product, 'id' | 'sku'>) => void;
    deductStock: (productId: string, quantity: number) => void;
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

export function InventoryProvider({ children, initialProducts }: { children: ReactNode, initialProducts: Product[] }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);

  const addProduct = (product: Omit<Product, 'id'|'sku'>) => {
    setProducts(prev => [...prev, { ...product, id: `prod-${Date.now()}`, sku: `SKU-${Date.now()}` }]);
  };
  
  const deductStock = (productId: string, quantity: number) => {
    setProducts(prev =>
      prev.map(p =>
        p.id === productId ? { ...p, stock: p.stock - quantity } : p
      )
    );
  };

  return (
    <InventoryContext.Provider value={{ products, addProduct, deductStock }}>
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const context = useContext(InventoryContext);
  if (context === undefined) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
}
