
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/hooks/use-auth';
import { AuthDialog } from '@/components/auth-dialog';
import { CreditCard, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

const shippingSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  address: z.string().min(5, { message: 'Address must be at least 5 characters.' }),
  city: z.string().min(2, { message: 'City must be at least 2 characters.' }),
  zip: z.string().regex(/^\d{5}$/, { message: 'Must be a 5-digit zip code.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  paymentMethod: z.string({
    required_error: "You need to select a payment method.",
  }),
});

type ShippingFormData = z.infer<typeof shippingSchema>;

function OrderSummary() {
  const { cartItems, getCartTotal } = useCart();
  const total = getCartTotal();
  const shipping = 5.0; // Flat rate shipping
  const tax = total * 0.08; // 8% tax
  const grandTotal = total + shipping + tax;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
        <CardDescription>Review your items before placing the order.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {cartItems.map(item => (
            <div key={item.product.id} className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                 <div className="relative h-16 w-16 rounded-md overflow-hidden">
                    <Image
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                <div>
                  <p className="font-medium">{item.product.name}</p>
                  <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                </div>
              </div>
              <p className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
        </div>
        <Separator />
        <div className="space-y-1">
          <div className="flex justify-between">
            <p className="text-muted-foreground">Subtotal</p>
            <p>${total.toFixed(2)}</p>
          </div>
          <div className="flex justify-between">
            <p className="text-muted-foreground">Shipping</p>
            <p>${shipping.toFixed(2)}</p>
          </div>
          <div className="flex justify-between">
            <p className="text-muted-foreground">Tax</p>
            <p>${tax.toFixed(2)}</p>
          </div>
        </div>
        <Separator />
        <div className="flex justify-between font-bold text-lg">
          <p>Total</p>
          <p>${grandTotal.toFixed(2)}</p>
        </div>
      </CardContent>
    </Card>
  )
}

function ShippingForm({onSubmit}: {onSubmit: (data: ShippingFormData) => void}) {
    const { user } = useAuth();
    const form = useForm<ShippingFormData>({
        resolver: zodResolver(shippingSchema),
        defaultValues: {
            name: '',
            address: '',
            city: '',
            zip: '',
            email: ''
        },
    });

    useEffect(() => {
        if (user) {
            form.reset({
                name: user.displayName || '',
                email: user.email || '',
                address: '',
                city: '',
                zip: '',
            });
        }
    }, [user, form]);


    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Shipping & Payment</CardTitle>
                    <CardDescription>Enter your address and choose a payment method.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6">
                    <div className="grid gap-4">
                      <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                          <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                              <Input placeholder="John Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                          </FormItem>
                      )}
                      />
                      <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                          <FormItem>
                          <FormLabel>Address</FormLabel>
                          <FormControl>
                              <Input placeholder="123 Main St" {...field} />
                          </FormControl>
                          <FormMessage />
                          </FormItem>
                      )}
                      />
                      <div className="grid grid-cols-2 gap-4">
                          <FormField
                          control={form.control}
                          name="city"
                          render={({ field }) => (
                              <FormItem>
                              <FormLabel>City</FormLabel>
                              <FormControl>
                                  <Input placeholder="Anytown" {...field} />
                              </FormControl>
                              <FormMessage />
                              </FormItem>
                          )}
                          />
                          <FormField
                          control={form.control}
                          name="zip"
                          render={({ field }) => (
                              <FormItem>
                              <FormLabel>Zip Code</FormLabel>
                              <FormControl>
                                  <Input placeholder="12345" {...field} />
                              </FormControl>
                              <FormMessage />
                              </FormItem>
                          )}
                          />
                      </div>
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                              <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                  <Input placeholder="you@example.com" {...field} />
                              </FormControl>
                              <FormMessage />
                              </FormItem>
                          )}
                          />
                    </div>
                    <Separator/>
                    <FormField
                      control={form.control}
                      name="paymentMethod"
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <FormLabel className="font-semibold">Payment Method</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="flex flex-col space-y-1"
                            >
                              <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4">
                                <FormControl>
                                  <RadioGroupItem value="card" />
                                </FormControl>
                                <FormLabel className="font-normal flex items-center gap-2">
                                  <CreditCard className="h-5 w-5" /> Credit/Debit Card
                                </FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4">
                                <FormControl>
                                  <RadioGroupItem value="mtn" />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  MTN Mobile Money
                                </FormLabel>
                              </FormItem>
                               <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4">
                                <FormControl>
                                  <RadioGroupItem value="telecel" />
                                </FormControl>
                                <FormLabel className="font-normal">
                                 Telecel Cash
                                </FormLabel>
                              </FormItem>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                </CardContent>
                <CardFooter>
                    <Button type="submit" className="w-full">Place Order</Button>
                </CardFooter>
            </Card>
            </form>
        </Form>
    )
}

export default function CheckoutPage() {
  const { user, loading } = useAuth();
  const { cartItems, clearCart } = useCart();
  const { toast } = useToast();
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const router = useRouter();

  const handlePlaceOrder = (data: ShippingFormData) => {
    console.log("Order placed:", {
        shippingDetails: data,
        items: cartItems,
    });
    
    toast({
      title: "Order Placed!",
      description: "Thank you for your purchase. We've received your order.",
    });

    clearCart();
    router.push('/');
  };

  if (loading) {
     return (
        <div className="container mx-auto px-4 py-8 text-center">
            <div className="flex justify-center items-center gap-4">
                <Loader2 className="h-8 w-8 animate-spin" />
                <p className="text-muted-foreground">Verifying authentication...</p>
            </div>
        </div>
     );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-3xl font-bold mb-4">Please Log In</h1>
        <p className="text-muted-foreground mb-6">
          You need to be logged in to proceed to checkout.
        </p>
        <Button onClick={() => setAuthDialogOpen(true)}>Login or Sign Up</Button>
        <AuthDialog open={authDialogOpen} onOpenChange={setAuthDialogOpen} />
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-8">
          You can't proceed to checkout without any items.
        </p>
        <Button asChild>
          <Link href="/">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold tracking-tight text-center mb-8">Checkout</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="space-y-8">
         <ShippingForm onSubmit={handlePlaceOrder}/>
        </div>
        <div className="space-y-8">
          <OrderSummary />
        </div>
      </div>
    </div>
  );
}
