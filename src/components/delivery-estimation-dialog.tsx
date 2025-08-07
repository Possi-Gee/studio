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
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';

export function DeliveryEstimationDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [address, setAddress] = useState('');
  const [currentUrl, setCurrentUrl] = useState('');
  const { toast } = useToast();
  const defaultPosition = { lat: 51.5072, lng: -0.1276 };
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

  useEffect(() => {
    if (window) {
      setCurrentUrl(window.location.origin);
    }
  }, []);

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
          {!apiKey && (
             <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Configuration Error</AlertTitle>
                <AlertDescription>
                    The Google Maps API key is missing. Please add it to your <code>.env.local</code> file.
                </AlertDescription>
            </Alert>
          )}
           {apiKey && currentUrl && (
             <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Is the map not loading?</AlertTitle>
                <AlertDescription>
                  <p>Make sure your API key has the correct restrictions in the Google Cloud Console.</p>
                  <p className="font-semibold mt-2">Your site URL to authorize:</p>
                  <code className="text-xs font-mono p-1 bg-muted rounded-md relative break-all">{currentUrl}/*</code>
                </AlertDescription>
            </Alert>
          )}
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
            {apiKey ? (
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
            ) : (
                <div className="flex h-full w-full items-center justify-center bg-muted">
                    <p className="text-muted-foreground">Map requires API key</p>
                </div>
            )}
          </div>
        </div>
        <DialogFooter>
          <Button type="button" onClick={handleCheckDelivery} className="w-full sm:w-auto" variant="outline">Check Delivery</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
