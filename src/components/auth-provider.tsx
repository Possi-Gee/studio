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
  const { toast } = useToast();

  useEffect(() => {
    // This function will run once on component mount.
    const processAuth = async () => {
      try {
        const result = await getRedirectResult(auth);
        if (result) {
          // User successfully signed in via redirect.
          setUser(result.user);
          toast({
            title: 'Signed In Successfully',
            description: `Welcome back, ${result.user.displayName}!`,
          });
        }
      } catch (error) {
        console.error('Redirect result error:', error);
        toast({
          variant: 'destructive',
          title: 'Sign In Failed',
          description: 'There was a problem signing you in. Please try again.',
        });
      }

      // After processing the redirect (or if there was none),
      // set up the persistent listener for auth state changes.
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
        // We are no longer loading once we have a user or know there is no user.
        setLoading(false);
      });

      // Cleanup subscription on unmount
      return () => unsubscribe();
    };

    processAuth();
  }, [toast]);

  const value = useMemo(
    () => ({
      user,
      loading,
    }),
    [user, loading]
  );
  
  // Keep showing the loading indicator until the auth state is confirmed.
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <LoaderCircle className="h-8 w-8 animate-spin" />
        <span className="ml-4">Verifying authentication...</span>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
