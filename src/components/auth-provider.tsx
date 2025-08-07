'use client';

import type { ReactNode } from 'react';
import { createContext, useEffect, useState, useMemo } from 'react';
import { onAuthStateChanged, getRedirectResult, type User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Loader2 } from 'lucide-react';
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
    // This handles the redirect result after returning from Google sign-in
    getRedirectResult(auth)
      .then((result) => {
        if (result) {
          toast({
            title: "Signed In Successfully",
            description: "Welcome back!",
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
      }).finally(() => {
        // This makes sure we don't show the loader forever if there's no redirect.
        // The onAuthStateChanged will handle the final user state.
      });

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [toast]);

  const value = useMemo(
    () => ({
      user,
      loading,
    }),
    [user, loading]
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
