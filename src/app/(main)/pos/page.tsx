import { CartProvider } from '@/hooks/use-cart';
import PosClient from './pos-client';
import { products } from '@/lib/data';

export default function PosPage() {
  return (
    <CartProvider>
      <PosClient allProducts={products} />
    </CartProvider>
  );
}
