import type { Product, Transaction, Customer, Discount } from './types';

export const products: Product[] = [
  { id: 'prod-1', name: 'Ergonomic Mouse', category: 'Electronics', price: 75.0, stock: 120, sku: 'EM-001' },
  { id: 'prod-2', name: 'Mechanical Keyboard', category: 'Electronics', price: 120.0, stock: 80, sku: 'MK-002' },
  { id: 'prod-3', name: '4K 27" Monitor', category: 'Electronics', price: 450.0, stock: 50, sku: '4KM-003' },
  { id: 'prod-4', name: 'Noise-Cancelling Headphones', category: 'Audio', price: 250.0, stock: 3, sku: 'NCH-004' },
  { id: 'prod-5', name: 'USB-C Hub', category: 'Accessories', price: 45.0, stock: 200, sku: 'UCH-005' },
  { id: 'prod-6', name: 'Adjustable Office Chair', category: 'Furniture', price: 350.0, stock: 30, sku: 'AOC-006' },
  { id: 'prod-7', name: 'World Map Desk Mat', category: 'Accessories', price: 25.0, stock: 150, sku: 'DMW-007' },
  { id: 'prod-8', name: '1080p Webcam', category: 'Electronics', price: 60.0, stock: 90, sku: 'WC-008' },
  { id: 'prod-9', name: 'Sleek Laptop', category: 'Electronics', price: 1200.0, stock: 25, sku: 'SL-009' },
  { id: 'prod-10', name: 'Portable SSD 1TB', category: 'Storage', price: 150.0, stock: 75, sku: 'PSD-010' },
  { id: 'prod-11', name: 'Smart Speaker', category: 'Audio', price: 99.0, stock: 110, sku: 'SS-011' },
  { id: 'prod-12', name: 'Condenser Microphone', category: 'Audio', price: 180.0, stock: 40, sku: 'CM-012' },
];

export const transactions: Transaction[] = [
  { id: 'txn-1', date: '2024-07-28', customerName: 'Alice Johnson', total: 195.0, status: 'Completed', items: [{ productId: 'prod-1', quantity: 1 }, { productId: 'prod-2', quantity: 1 }] },
  { id: 'txn-2', date: '2024-07-28', customerName: 'Bob Williams', total: 450.0, status: 'Completed', items: [{ productId: 'prod-3', quantity: 1 }] },
  { id: 'txn-3', date: '2024-07-27', customerName: 'Charlie Brown', total: 275.0, status: 'Completed', items: [{ productId: 'prod-4', quantity: 1 }, { productId: 'prod-7', quantity: 1 }] },
  { id: 'txn-4', date: '2024-07-26', customerName: 'Diana Prince', total: 410.0, status: 'Pending', items: [{ productId: 'prod-6', quantity: 1 }, { productId: 'prod-5', quantity: 1 }] },
  { id: 'txn-5', date: '2024-07-25', customerName: 'Ethan Hunt', total: 60.0, status: 'Cancelled', items: [{ productId: 'prod-8', quantity: 1 }] },
];

export const customers: Customer[] = [
  { id: 'cust-1', name: 'Alice Johnson', email: 'alice@example.com', points: 1250, tier: 'Gold', joinDate: '2023-01-15' },
  { id: 'cust-2', name: 'Bob Williams', email: 'bob@example.com', points: 780, tier: 'Silver', joinDate: '2023-03-22' },
  { id: 'cust-3', name: 'Charlie Brown', email: 'charlie@example.com', points: 250, tier: 'Bronze', joinDate: '2023-05-30' },
  { id: 'cust-4', name: 'Diana Prince', email: 'diana@example.com', points: 1890, tier: 'Gold', joinDate: '2022-11-10' },
  { id: 'cust-5', name: 'Ethan Hunt', email: 'ethan@example.com', points: 450, tier: 'Bronze', joinDate: '2024-02-20' },
];

export const discounts: Discount[] = [
    { id: 'disc-1', code: 'SUMMER10', type: 'percentage', value: 10, status: 'Active' },
    { id: 'disc-2', code: 'SAVE20', type: 'fixed', value: 20, status: 'Active' },
    { id: 'disc-3', code: 'WINTERSALE', type: 'percentage', value: 15, status: 'Inactive' },
];


export const salesData = [
    { name: 'Jan', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Feb', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Mar', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Apr', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'May', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Jun', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Jul', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Aug', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Sep', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Oct', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Nov', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Dec', total: Math.floor(Math.random() * 5000) + 1000 },
  ];
  
export const categorySalesData = [
    { name: 'Electronics', value: 400, fill: 'var(--color-electronics)' },
    { name: 'Audio', value: 300, fill: 'var(--color-audio)' },
    { name: 'Accessories', value: 200, fill: 'var(--color-accessories)' },
    { name: 'Furniture', value: 278, fill: 'var(--color-furniture)' },
    { name: 'Storage', value: 189, fill: 'var(--color-storage)' },
];
