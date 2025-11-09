
'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';

// Define the shape of the user object
interface User {
  name: string;
  email: string;
}

// Define the shape of the context
interface UserContextType {
  user: User;
  updateUser: (newDetails: Partial<User>) => void;
  loading: boolean;
}

// Create the context with a default undefined value
const UserContext = createContext<UserContextType | undefined>(undefined);

// Define the UserProvider component
export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>({
    name: 'Loading...',
    email: '',
  });
  const [loading, setLoading] = useState(true);

  const fetchUser = useCallback(async () => {
    try {
        setLoading(true);
        const response = await fetch('/api/user');
        if (!response.ok) throw new Error("Failed to fetch user");
        const data = await response.json();
        setUser(data);
    } catch (error) {
        console.error(error);
        setUser({ name: 'Guest', email: '' }); // Fallback user
    } finally {
        setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const updateUser = (newDetails: Partial<User>) => {
    setUser(prevUser => ({ ...prevUser, ...newDetails }));
    // The actual API call is now handled on the profile page
  };

  const value = { user, updateUser, loading };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

// Define the custom hook to use the UserContext
export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
