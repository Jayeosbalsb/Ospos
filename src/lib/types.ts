export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  sku: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type Transaction = {
  id: string;
  date: string;
  customerName: string;
  total: number;
  status: 'Completed' | 'Pending' | 'Cancelled';
  items: { productId: string; quantity: number }[];
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  points: number;
  tier: 'Bronze' | 'Silver' | 'Gold';
  joinDate: string;
};

export type Discount = {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  status: 'Active' | 'Inactive';
};
