import DiscountsClient from './discounts-client';
import { discounts } from '@/lib/data';

export default function DiscountsPage() {
  return <DiscountsClient initialDiscounts={discounts} />;
}
