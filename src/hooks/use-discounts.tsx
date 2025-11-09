
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import type { Discount } from '@/lib/types';

interface DiscountsContextType {
    discounts: Discount[];
    addDiscount: (discount: Omit<Discount, 'id'>) => void;
    updateDiscount: (discount: Discount) => void;
    loading: boolean;
}

const DiscountsContext = createContext<DiscountsContextType | undefined>(undefined);

export function DiscountsProvider({ children }: { children: ReactNode }) {
  const [discounts, setDiscounts] = useState<Discount[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchDiscounts = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/discounts');
      if (!response.ok) throw new Error('Failed to fetch discounts');
      const data = await response.json();
      setDiscounts(data);
    } catch (error) {
      console.error(error);
      setDiscounts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDiscounts();
  }, [fetchDiscounts]);

  const addDiscount = (discount: Omit<Discount, 'id'>) => {
    // This should ideally call a POST endpoint. Not implemented for this pass.
    const newDiscount = { ...discount, id: `disc-${Date.now()}` };
    setDiscounts(prev => [...prev, newDiscount]);
  };
  
  const updateDiscount = (updatedDiscount: Discount) => {
    // This should ideally call a PATCH/PUT endpoint. Not implemented for this pass.
    setDiscounts(prev => prev.map(d => d.id === updatedDiscount.id ? updatedDiscount : d));
  };

  return (
    <DiscountsContext.Provider value={{ discounts, addDiscount, updateDiscount, loading }}>
      {children}
    </DiscountsContext.Provider>
  );
}

export function useDiscounts() {
  const context = useContext(DiscountsContext);
  if (context === undefined) {
    throw new Error('useDiscounts must be used within a DiscountsProvider');
  }
  return context;
}
