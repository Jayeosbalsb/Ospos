import LoyaltyClient from './loyalty-client';
import { customers } from '@/lib/data';

export default function LoyaltyPage() {
  return <LoyaltyClient initialCustomers={customers} />;
}
