'use client';

import type { ReactNode } from 'react';
import { createContext, useEffect, useState, useMemo } from 'react';
import { onAuthStateChanged, getRedirectResult, type User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Loader2 as LoaderCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AuthContextType {
  user: User | null;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isInitialLoad, setIsInitialLoad] = useState(true); // Track initial mount
  const { toast } = useToast();

  useEffect(() => {
    setIsInitialLoad(false); // Set to false after the first render on the client
    
    // This flag helps prevent toast from showing on initial load
    let hasCheckedRedirectResult = false;

    // Handle the redirect result from Google Sign-In
    getRedirectResult(auth)
      .then((result) => {
        if (result && !hasCheckedRedirectResult) {
          hasCheckedRedirectResult = true;
          toast({
            title: "Signed In Successfully",
            description: `Welcome back, ${result.user.displayName}!`,
          });
        }
      })
      .catch((error) => {
        console.error("Redirect result error:", error);
        toast({
          variant: "destructive",
          title: "Sign In Failed",
          description: "There was a problem signing you in. Please try again.",
        });
      })
      .finally(() => {
         // This runs regardless of sign-in attempt, listening for auth changes
         const unsubscribe = onAuthStateChanged(auth, (user) => {
            setUser(user);
            setLoading(false);
          });
      
          // Cleanup subscription on unmount
          return () => unsubscribe();
      });
  }, [toast]);

  const value = useMemo(
    () => ({
      user,
      loading,
    }),
    [user, loading]
  );
  
  // Display a loading indicator while we check for an active session.
  // Don't show the loader on the very first render to avoid hydration mismatch.
  if (loading || isInitialLoad) {
    return (
      <div className="flex items-center justify-center h-screen">
        <LoaderCircle className="h-8 w-8 animate-spin" />
        <span className="ml-4">Verifying authentication...</span>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
