import InventoryClient from './inventory-client';
import { products } from '@/lib/data';

export default function InventoryPage() {
  return <InventoryClient initialProducts={products} />;
}
