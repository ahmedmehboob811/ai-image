
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AuthContextType {
  isSignedIn: boolean;
  user: { fullName: string; imageUrl: string } | null;
  signIn: () => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const ClerkProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const user = isSignedIn ? { fullName: 'Sam Wilson', imageUrl: `https://i.pravatar.cc/100?u=samwilson` } : null;

  const signIn = () => setIsSignedIn(true);
  const signOut = () => setIsSignedIn(false);

  return (
    <AuthContext.Provider value={{ isSignedIn, user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within a ClerkProvider');
  }
  return context;
};

export const useUser = () => {
  const { user, isSignedIn } = useAuth();
  return { isSignedIn, user };
};
