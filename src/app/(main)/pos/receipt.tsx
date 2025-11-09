'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import type { CartItem } from '@/lib/types';
import { Logo } from '@/components/logo';

interface ReceiptProps {
  isOpen: boolean;
  onClose: () => void;
  onNewOrder: () => void;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
}

export function Receipt({ isOpen, onClose, onNewOrder, items, subtotal, tax, total }: ReceiptProps) {
  
  const handlePrint = () => {
    // This is a placeholder for a real print function
    alert('Printing receipt...');
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-sm bg-white text-black">
        <DialogHeader className="items-center">
          <Logo />
          <DialogTitle className="text-center">Thank You!</DialogTitle>
        </DialogHeader>
        <div className="space-y-2 text-sm">
          <div className="text-center text-muted-foreground">
            <p>123 Market St, San Francisco, CA</p>
            <p>{new Date().toLocaleString()}</p>
          </div>
          <Separator className="my-2 bg-gray-300"/>
          {items.map(item => (
            <div key={item.product.id} className="flex justify-between">
              <div>
                <p>{item.product.name}</p>
                <p className="text-muted-foreground">Qty: {item.quantity}</p>
              </div>
              <p>${(item.product.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
          <Separator className="my-2 bg-gray-300"/>
          <div className="space-y-1">
            <div className="flex justify-between">
              <p>Subtotal</p>
              <p>${subtotal.toFixed(2)}</p>
            </div>
            <div className="flex justify-between">
              <p>Tax (8%)</p>
              <p>${tax.toFixed(2)}</p>
            </div>
          </div>
          <Separator className="my-2 bg-gray-300" />
          <div className="flex justify-between font-bold text-base">
            <p>Total</p>
            <p>${total.toFixed(2)}</p>
          </div>
        </div>
        <DialogFooter className="gap-2 sm:justify-center">
          <Button type="button" variant="outline" onClick={handlePrint}>
            Print Receipt
          </Button>
          <Button type="button" onClick={onNewOrder}>New Order</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
