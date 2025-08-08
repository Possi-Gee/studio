'use client';

import Image from 'next/image';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useCart } from '@/hooks/use-cart';
import { PlusCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercentage = hasDiscount
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;

  return (
    <Card className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group">
      <div className="relative">
        <div className="relative w-full h-56">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            data-ai-hint={`${product.category} ${product.name}`}
          />
        </div>
        {hasDiscount && (
          <Badge
            variant="destructive"
            className="absolute top-2 right-2 text-base"
            style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}
          >
            -{discountPercentage}%
          </Badge>
        )}
      </div>

      <CardContent className="p-4 flex-grow flex flex-col">
        <h3 className="text-lg font-medium truncate group-hover:text-primary">{product.name}</h3>
        <div className="mt-2">
          <span className="text-2xl font-bold">GH₵ {product.price.toFixed(2)}</span>
          {hasDiscount && (
            <span className="ml-2 text-muted-foreground line-through">
              GH₵ {product.originalPrice!.toFixed(2)}
            </span>
          )}
        </div>
        
      </CardContent>
      <CardFooter className="p-4 mt-auto">
          <Button className="w-full" onClick={() => addToCart(product)}>
            <PlusCircle className="mr-2 h-4 w-4" /> Add to Cart
          </Button>
      </CardFooter>
    </Card>
  );
}
