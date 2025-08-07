'use client';

import { useEffect, useState, useCallback } from 'react';
import { APIProvider, Map, Marker, useMapsLibrary, useMap } from '@vis.gl/react-google-maps';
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
import { AlertTriangle, Loader2 } from 'lucide-react';

const defaultPosition = { lat: 51.5072, lng: -0.1276 };

function DeliveryMap({ position }: { position: google.maps.LatLngLiteral }) {
    const map = useMap();

    useEffect(() => {
        if (map) {
            map.panTo(position);
        }
    }, [map, position]);
    
    return (
        <>
            <Marker position={position} />
        </>
    )
}

export function DeliveryEstimationDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [address, setAddress] = useState('Buckingham Palace, London');
  const [markerPosition, setMarkerPosition] = useState<google.maps.LatLngLiteral>(defaultPosition);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';
  const geocodingApiLoaded = useMapsLibrary('geocoding');

  const handleGeocode = useCallback(async () => {
    if (address.trim() === '') {
        toast({
            variant: "destructive",
            title: "Address required",
            description: "Please enter an address to check delivery.",
        });
        return;
    }
    if (!geocodingApiLoaded) {
      toast({
        variant: "destructive",
        title: "Geocoding service not available",
        description: "Please try again in a moment.",
      });
      return;
    }

    setLoading(true);
    const geocoder = new window.google.maps.Geocoder();
    try {
      const response = await geocoder.geocode({ address });
      if (response.results[0]) {
        const location = response.results[0].geometry.location;
        setMarkerPosition({ lat: location.lat(), lng: location.lng() });
        toast({
            title: "Delivery Confirmed!",
            description: `We can deliver to ${response.results[0].formatted_address}. Your order will arrive in ~30-45 minutes.`,
        });
        onOpenChange(false);
      } else {
        toast({
            variant: "destructive",
            title: "Address not found",
            description: "We couldn't find that address. Please check and try again.",
        });
      }
    } catch (error) {
      console.error('Geocoding error:', error);
      toast({
        variant: "destructive",
        title: "Geocoding Error",
        description: "There was a problem finding the address.",
      });
    } finally {
        setLoading(false);
    }
  }, [address, geocodingApiLoaded, onOpenChange, toast]);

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
                  <DeliveryMap position={markerPosition} />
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
          <Button type="button" onClick={handleGeocode} disabled={loading} className="w-full sm:w-auto">
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Check Delivery
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
