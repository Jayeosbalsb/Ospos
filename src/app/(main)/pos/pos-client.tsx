'use client';

import { useState, useEffect } from 'react';
import { useCart } from '@/hooks/use-cart';
import type { Product, CartItem, Transaction, Discount } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Plus, Minus, X, Trash2, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useToast } from "@/hooks/use-toast";
import { Receipt } from './receipt';
import { useInventory } from '@/hooks/use-inventory';
import { useTransactions } from '@/hooks/use-transactions';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { discounts } from '@/lib/data';

const ProductCard = ({ product, onAddToCart }: { product: Product, onAddToCart: (product: Product) => void }) => {
  const productImage = PlaceHolderImages.find(p => p.id === product.id);

  return (
    <Card className="overflow-hidden cursor-pointer hover:border-primary transition-colors" onClick={() => onAddToCart(product)}>
      <div className="relative aspect-[4/3] w-full">
        <Image
          src={productImage?.imageUrl || 'https://picsum.photos/seed/placeholder/400/300'}
          alt={product.name}
          fill
          className="object-cover"
          data-ai-hint={productImage?.imageHint || 'product photo'}
        />
        {product.stock === 0 && <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-bold">OUT OF STOCK</div>}
      </div>
      <CardHeader className="p-4">
        <CardTitle className="text-base">{product.name}</CardTitle>
        <CardDescription>${product.price.toFixed(2)}</CardDescription>
      </CardHeader>
    </Card>
  );
};

const Cart = ({ onCheckout, selectedDiscount, onDiscountChange, isProcessing }: { onCheckout: (receiptData: { items: CartItem[], subtotal: number, tax: number, total: number, transactionId: string, discount?: Discount, discountAmount?: number }) => void, selectedDiscount: string, onDiscountChange: (discountId: string) => void, isProcessing: boolean }) => {
    const { state, dispatch } = useCart();
    const { toast } = useToast();
    
    const subtotal = state.items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const tax = subtotal * 0.08;
    
    let total = subtotal + tax;
    let discountAmount = 0;
    let appliedDiscount: Discount | undefined = undefined;

    if (selectedDiscount && state.items.length > 0) {
      appliedDiscount = discounts.find(d => d.id === selectedDiscount);
      if (appliedDiscount) {
        if (appliedDiscount.type === 'fixed') {
          discountAmount = appliedDiscount.value;
          total -= discountAmount;
        } else if (appliedDiscount.type === 'percentage') {
          discountAmount = subtotal * (appliedDiscount.value / 100);
          total -= discountAmount;
        }
      }
    }


    const handleCheckout = () => {
        if (state.items.length === 0) {
            toast({
                title: "Empty Cart",
                description: "Please add items to the cart before checking out.",
                variant: "destructive",
            });
            return;
        }
        
        onCheckout({ 
            items: state.items, 
            subtotal, 
            tax, 
            total,
            transactionId: `txn-${Date.now()}`, // This will be replaced by the server-generated ID
            discount: appliedDiscount,
            discountAmount,
        });
    };

  return (
      <Card className="flex flex-col h-full">
        <CardHeader>
          <CardTitle>Current Order</CardTitle>
        </CardHeader>
        <ScrollArea className="flex-grow">
          <CardContent>
            {state.items.length === 0 ? (
              <p className="text-center text-muted-foreground py-12">Your cart is empty.</p>
            ) : (
              <div className="space-y-4">
                {state.items.map(item => (
                  <div key={item.product.id} className="flex items-center gap-4">
                    <div className="flex-1">
                      <p className="font-medium">{item.product.name}</p>
                      <p className="text-sm text-muted-foreground">${item.product.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => dispatch({ type: 'UPDATE_QUANTITY', payload: { productId: item.product.id, quantity: item.quantity - 1 } })}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span>{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => dispatch({ type: 'ADD_ITEM', payload: item.product })}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item.product.id })}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </ScrollArea>
        {state.items.length > 0 && (
          <CardFooter className="flex-col !items-stretch gap-2 pt-4">
            <Separator />
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
                <Select value={selectedDiscount} onValueChange={onDiscountChange}>
                    <SelectTrigger className="h-auto p-0 border-0 bg-transparent text-sm w-fit">
                        <SelectValue placeholder="Add Discount" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="none">No Discount</SelectItem>
                        {discounts.filter(d => d.status === 'Active').map(discount => (
                            <SelectItem key={discount.id} value={discount.id}>
                                {discount.code} - {discount.type === 'fixed' ? `$${discount.value}` : `${discount.value}%`} off
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                {discountAmount > 0 && <span className="text-green-600">-${discountAmount.toFixed(2)}</span>}
            </div>
            <div className="flex justify-between text-sm">
              <span>Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex gap-2 mt-4">
              <Button variant="outline" className="w-full" onClick={() => dispatch({ type: 'CLEAR_CART' })} disabled={isProcessing}><Trash2 className="mr-2 h-4 w-4"/>Clear</Button>
              <Button className="w-full bg-accent hover:bg-accent/90" onClick={handleCheckout} disabled={isProcessing}>
                {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Charge
              </Button>
            </div>
          </CardFooter>
        )}
      </Card>
  );
};

export default function PosClient() {
  const { products, deductStock } = useInventory();
  const { addTransaction } = useTransactions();
  const { dispatch } = useCart();
  const { toast } = useToast();

  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptData, setReceiptData] = useState<{items: CartItem[], subtotal: number, tax: number, total: number, transactionId: string, discount?: Discount, discountAmount?: number} | null>(null);
  const [selectedDiscount, setSelectedDiscount] = useState('none');
  const [isClient, setIsClient] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleAddToCart = (product: Product) => {
    if (product.stock > 0) {
      dispatch({ type: 'ADD_ITEM', payload: product });
    } else {
        toast({
            title: "Out of Stock",
            description: `${product.name} is currently unavailable.`,
            variant: "destructive",
        })
    }
  }

  const handleCheckout = async (data: { items: CartItem[], subtotal: number, tax: number, total: number, transactionId: string, discount?: Discount, discountAmount?: number }) => {
    setIsProcessing(true);
    // 1. Deduct stock
    // This should ideally happen in a single transaction on the backend
    data.items.forEach(item => {
      deductStock(item.product.id, item.quantity);
    });

    // 2. Create new transaction record
    const newTransaction: Omit<Transaction, 'id' | 'date'> = {
        customerName: 'Walk-in Customer', // Placeholder
        total: data.total,
        status: 'Completed',
        items: data.items.map(i => ({ productId: i.product.id, quantity: i.quantity, price: i.product.price, name: i.product.name })),
        discountCode: data.discount?.code,
        discountAmount: data.discountAmount,
    }
    await addTransaction(newTransaction);
    
    // 3. Show receipt
    // In a real app, you might want to use the ID from the server response
    setReceiptData(data);
    setShowReceipt(true);
    setIsProcessing(false);
  };
  
  const handleNewOrder = () => {
      setShowReceipt(false);
      setReceiptData(null);
      dispatch({ type: 'CLEAR_CART' });
      setSelectedDiscount('none');
  }

  const handleDiscountChange = (discountId: string) => {
    setSelectedDiscount(discountId);
  }

  if (!isClient) {
      return null;
  }

  return (
    <>
      <div className="grid lg:grid-cols-3 gap-6 h-[calc(100vh-10rem)]">
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Products</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[calc(100vh-16rem)]">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pr-4">
                  {products.map(product => (
                    <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart}/>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1">
          <Cart onCheckout={handleCheckout} selectedDiscount={selectedDiscount} onDiscountChange={handleDiscountChange} isProcessing={isProcessing} />
        </div>
      </div>
      {receiptData && (
        <Receipt 
            isOpen={showReceipt} 
            onClose={handleNewOrder}
            onNewOrder={handleNewOrder}
            {...receiptData} 
        />
      )}
    </>
  );
}
