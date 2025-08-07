'use client';

import { useEffect, useState } from 'react';
import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from "@/hooks/use-toast";

export function DeliveryEstimationDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [address, setAddress] = useState('');
  const { toast } = useToast();
  const defaultPosition = { lat: 51.5072, lng: -0.1276 };
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

  useEffect(() => {
    if (open) {
      console.log('Using Google Maps API Key:', apiKey ? `...${apiKey.slice(-4)}` : 'Not found');
    }
  }, [open, apiKey]);

  const handleCheckDelivery = () => {
    if (address.trim() === '') {
        toast({
            variant: "destructive",
            title: "Address required",
            description: "Please enter an address to check delivery.",
        });
        return;
    }
    toast({
        title: "Delivery Confirmed!",
        description: `We can deliver to ${address}. Your order will arrive in ~30-45 minutes.`,
    });
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Estimate Delivery</DialogTitle>
          <DialogDescription>
            Enter your address to see if we deliver to your area and get an estimated time.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="address" className="text-right">
              Address
            </Label>
            <Input
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="col-span-3"
              placeholder="e.g., Buckingham Palace, London"
            />
          </div>
          <div className="h-[300px] w-full rounded-lg border bg-muted overflow-hidden">
            <APIProvider apiKey={apiKey}>
              <Map
                defaultCenter={defaultPosition}
                defaultZoom={11}
                gestureHandling={'greedy'}
                disableDefaultUI={true}
                mapId="speedyGrocerMap"
                className="h-full w-full"
              >
                <Marker position={defaultPosition} />
              </Map>
            </APIProvider>
          </div>
          <p className="text-xs text-center text-muted-foreground">
            A Google Maps API key is required for the map to function correctly. If the map is not loading, please check the console for errors and ensure your API key is set.
          </p>
        </div>
        <DialogFooter>
          <Button type="button" onClick={handleCheckDelivery} className="w-full sm:w-auto" variant="outline">Check Delivery</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
