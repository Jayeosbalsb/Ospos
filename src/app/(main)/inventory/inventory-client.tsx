'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MoreHorizontal, PlusCircle, AlertTriangle, Loader2 } from 'lucide-react';
import type { Product } from '@/lib/types';
import { detectInventoryAnomaly } from '@/ai/flows/inventory-anomaly-detection';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useInventory } from '@/hooks/use-inventory';

export default function InventoryClient() {
  const { products, addProduct, loading } = useInventory();
  const [isAddProductDialogOpen, setAddProductDialogOpen] = useState(false);
  const [isAnomalyDialogOpen, setAnomalyDialogOpen] = useState(false);
  const [anomalyResult, setAnomalyResult] = useState<{isAnomaly: boolean, explanation: string} | null>(null);
  const [isCheckingAnomaly, setIsCheckingAnomaly] = useState(false);

  const getProductImage = (productId: string) => {
    const img = PlaceHolderImages.find(p => p.id === productId);
    return img ? { url: img.imageUrl, hint: img.imageHint } : { url: 'https://picsum.photos/seed/placeholder/40/40', hint: 'product placeholder' };
  }

  const handleAddProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newProduct: Omit<Product, 'id' | 'sku'> = {
        name: formData.get('name') as string,
        price: Number(formData.get('price')),
        stock: Number(formData.get('stock')),
        category: 'Uncategorized'
    };
    addProduct(newProduct);
    setAddProductDialogOpen(false);
  }

  const handleCheckAnomaly = async () => {
    setIsCheckingAnomaly(true);
    setAnomalyResult(null);
    try {
      // Using mock data for demonstration
      const result = await detectInventoryAnomaly({
        productName: 'Ergonomic Mouse',
        historicalData: 'Jan: 100, Feb: 110, Mar: 105, Apr: 115',
        recentData: 'May: 180',
        threshold: 2,
      });
      setAnomalyResult(result);
    } catch (error) {
      console.error('Anomaly detection failed:', error);
      setAnomalyResult({ isAnomaly: false, explanation: 'Failed to check for anomalies. Please try again.' });
    }
    setIsCheckingAnomaly(false);
  };

  const getStockStatus = (stock: number) => {
    if (stock === 0) return <Badge variant="destructive">Out of Stock</Badge>;
    if (stock < 10) return <Badge variant="secondary" className="bg-yellow-400 text-black">Low Stock</Badge>;
    return <Badge variant="default" className="bg-green-500">In Stock</Badge>;
  }

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Inventory</h2>
          <p className="text-muted-foreground">Manage your products and stock levels.</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setAnomalyDialogOpen(true)}>
            <AlertTriangle className="mr-2 h-4 w-4" /> Check for Anomalies
          </Button>
          <Button onClick={() => setAddProductDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Product
          </Button>
        </div>
      </div>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">Image</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Price</TableHead>
                <TableHead className="hidden md:table-cell">Stock</TableHead>
                <TableHead className="hidden md:table-cell">SKU</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center">
                        <Loader2 className="h-6 w-6 animate-spin mx-auto text-primary" />
                        <p className="mt-2">Loading products...</p>
                    </TableCell>
                </TableRow>
              ) : products.map((product) => {
                  const productImage = getProductImage(product.id);
                  return (
                    <TableRow key={product.id}>
                    <TableCell className="hidden sm:table-cell">
                      <Image
                        alt={product.name}
                        className="aspect-square rounded-md object-cover"
                        height="64"
                        src={productImage.url}
                        width="64"
                        data-ai-hint={productImage.hint}
                      />
                    </TableCell>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>{getStockStatus(product.stock)}</TableCell>
                    <TableCell>${product.price.toFixed(2)}</TableCell>
                    <TableCell className="hidden md:table-cell">{product.stock}</TableCell>
                    <TableCell className="hidden md:table-cell">{product.sku}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Edit</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                  )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add Product Dialog */}
      <Dialog open={isAddProductDialogOpen} onOpenChange={setAddProductDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <form onSubmit={handleAddProduct}>
            <DialogHeader>
              <DialogTitle>Add New Product</DialogTitle>
              <DialogDescription>Fill in the details for the new product.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Name</Label>
                <Input id="name" name="name" defaultValue="New Product" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="price" className="text-right">Price</Label>
                <Input id="price" name="price" type="number" defaultValue="0" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="stock" className="text-right">Stock</Label>
                <Input id="stock" name="stock" type="number" defaultValue="0" className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Save Product</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      
      {/* Anomaly Detection Dialog */}
      <Dialog open={isAnomalyDialogOpen} onOpenChange={setAnomalyDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Inventory Anomaly Detection</DialogTitle>
            <DialogDescription>Use AI to detect unusual patterns in your inventory levels.</DialogDescription>
          </DialogHeader>
          {!anomalyResult && !isCheckingAnomaly && (
            <div className="p-4 text-center">
              <Button onClick={handleCheckAnomaly}>Run Anomaly Check</Button>
            </div>
          )}
          {isCheckingAnomaly && (
             <div className="flex items-center justify-center p-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="ml-4">Checking for anomalies...</p>
             </div>
          )}
          {anomalyResult && (
            <div className="mt-4 space-y-4">
               <Card className={anomalyResult.isAnomaly ? "border-destructive" : "border-green-500"}>
                 <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                    {anomalyResult.isAnomaly ? <AlertTriangle className="h-6 w-6 text-destructive" /> : <AlertTriangle className="h-6 w-6 text-green-500" />}
                    <CardTitle>{anomalyResult.isAnomaly ? 'Anomaly Detected!' : 'No Anomaly Detected'}</CardTitle>
                 </CardHeader>
                 <CardContent>
                    <p>{anomalyResult.explanation}</p>
                 </CardContent>
               </Card>
               <Button onClick={handleCheckAnomaly} className="w-full">Run Again</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

    </>
  );
}
