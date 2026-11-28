// UserContext.tsx
import React, { createContext, useState, useContext, ReactNode } from 'react';

interface UserContextType {
  role: string;
  setRole: (role: string) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

/** Read role synchronously so admin gates don't redirect before hydration. */
function readStoredRole(): string {
  try {
    return localStorage.getItem('role') ?? 'user';
  } catch {
    return 'user';
  }
}

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<string>(readStoredRole);

  return (
    <UserContext.Provider value={{ role, setRole }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within a UserProvider');
  return context;
};
