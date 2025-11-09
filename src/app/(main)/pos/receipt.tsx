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
import type { CartItem, Discount } from '@/lib/types';
import { Logo } from '@/components/logo';

interface ReceiptProps {
  isOpen: boolean;
  onClose: () => void;
  onNewOrder: () => void;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  transactionId: string;
  discount?: Discount;
  discountAmount?: number;
}

export function Receipt({ isOpen, onClose, onNewOrder, items, subtotal, tax, total, transactionId, discountAmount }: ReceiptProps) {
  
  const handlePrint = () => {
    // This is a placeholder for a real print function
    alert('Printing receipt...');
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-sm bg-white text-black">
        <DialogHeader className="items-center text-center pt-4">
          <div className="scale-75">
            <Logo />
          </div>
          <DialogTitle className="text-lg font-semibold">Thank You!</DialogTitle>
          <div className="text-xs text-gray-500">
            <p>123 Market St, San Francisco, CA</p>
            <p>{new Date().toLocaleString()}</p>
            <p>Transaction ID: {transactionId}</p>
          </div>
        </DialogHeader>
        <div className="space-y-2 text-sm px-2">
          <Separator className="my-2 bg-gray-300"/>
          {items.map(item => (
            <div key={item.product.id} className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                    <p>{item.product.name}</p>
                    <p className="text-gray-500">Qty: {item.quantity}</p>
                </div>
                <p className="text-right">${(item.product.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
          <Separator className="my-2 bg-gray-300"/>
          <div className="space-y-1">
            <div className="flex justify-between">
              <p>Subtotal</p>
              <p>${subtotal.toFixed(2)}</p>
            </div>
            {discountAmount && discountAmount > 0 && (
              <div className="flex justify-between">
                <p>Discount</p>
                <p className="text-green-600">-${discountAmount.toFixed(2)}</p>
              </div>
            )}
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
        <DialogFooter className="gap-2 sm:justify-center pt-4">
          <Button type="button" variant="outline" onClick={handlePrint} className="text-black border-gray-400 hover:bg-gray-100">
            Print Receipt
          </Button>
          <Button type="button" onClick={onNewOrder} className="bg-blue-600 hover:bg-blue-700 text-white">New Order</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
