'use client';

import Link from 'next/link';
import { ShoppingBasket } from 'lucide-react';
import { ShoppingCart } from '@/components/shopping-cart';
import { UserNav } from '@/components/user-nav';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <ShoppingBasket className="h-6 w-6 text-primary" />
          <span className="font-bold inline-block font-headline">SpeedyGrocer</span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-2">
            <ShoppingCart />
            <UserNav />
          </nav>
        </div>
      </div>
    </header>
  );
}
