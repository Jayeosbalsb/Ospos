
'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

// Define the shape of the user object
interface User {
  name: string;
  email: string;
}

// Define the shape of the context
interface UserContextType {
  user: User;
  updateUser: (newDetails: Partial<User>) => void;
}

// Create the context with a default undefined value
const UserContext = createContext<UserContextType | undefined>(undefined);

// Define the UserProvider component
export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>({
    name: 'Admin User',
    email: 'ejaycrisostomo69@gmail.com',
  });

  const updateUser = (newDetails: Partial<User>) => {
    setUser(prevUser => ({ ...prevUser, ...newDetails }));
  };

  const value = { user, updateUser };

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
