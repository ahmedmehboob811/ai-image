
import React, { ReactNode } from 'react';
import { useAuth, useUser } from '../hooks/useClerkAuth';

export const SignedIn: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { isSignedIn } = useUser();
  return isSignedIn ? <>{children}</> : null;
};

export const SignedOut: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { isSignedIn } = useUser();
  return !isSignedIn ? <>{children}</> : null;
};

export const UserButton: React.FC = () => {
  const { user, signOut } = useAuth();
  if (!user) return null;

  return (
    <div className="flex items-center gap-3">
      <img src={user.imageUrl} alt={user.fullName} className="w-8 h-8 rounded-full" />
      <button
        onClick={signOut}
        className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75 transition"
      >
        Sign Out
      </button>
    </div>
  );
};

export const SignInButton: React.FC = () => {
  const { signIn } = useAuth();
  return (
    <button
      onClick={signIn}
      className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75 transition"
    >
      Sign In
    </button>
  );
};
