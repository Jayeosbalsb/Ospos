'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Product } from '@/lib/types';

interface InventoryContextType {
    products: Product[];
    addProduct: (product: Omit<Product, 'id' | 'sku'>) => void;
    deductStock: (productId: string, quantity: number) => void;
    loading: boolean;
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

export function InventoryProvider({ children, initialProducts }: { children: ReactNode, initialProducts: Product[] }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const response = await fetch('/api/products');
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
        // Fallback to initial products if API fails
        setProducts(initialProducts);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [initialProducts]);


  const addProduct = (product: Omit<Product, 'id'|'sku'>) => {
    // This part should ideally call a POST endpoint to add the product to the database
    const newProduct = { ...product, id: `prod-${Date.now()}`, sku: `SKU-${Date.now()}` };
    setProducts(prev => [...prev, newProduct]);
  };
  
  const deductStock = (productId: string, quantity: number) => {
    // This part should ideally call a PATCH/PUT endpoint to update stock in the database
    setProducts(prev =>
      prev.map(p =>
        p.id === productId ? { ...p, stock: p.stock - quantity } : p
      )
    );
  };

  return (
    <InventoryContext.Provider value={{ products, addProduct, deductStock, loading }}>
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
