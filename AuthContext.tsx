import React, { createContext, useContext, useState, useCallback } from 'react';

export type UserRole = 'admin' | 'employee';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  department?: string;
  position?: string;
  joinDate?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  signup: (email: string, password: string, name: string, role: UserRole) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const mockUsers: Record<string, User> = {
  'admin@dayflow.com': {
    id: '1',
    email: 'admin@dayflow.com',
    name: 'Sarah Johnson',
    role: 'admin',
    department: 'Human Resources',
    position: 'HR Manager',
    joinDate: '2022-01-15',
  },
  'employee@dayflow.com': {
    id: '2',
    email: 'employee@dayflow.com',
    name: 'Michael Chen',
    role: 'employee',
    department: 'Engineering',
    position: 'Software Developer',
    joinDate: '2023-03-20',
  },
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('dayflow_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = useCallback(async (email: string, password: string, role: UserRole) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const mockUser = mockUsers[email.toLowerCase()];
    if (mockUser && mockUser.role === role) {
      setUser(mockUser);
      localStorage.setItem('dayflow_user', JSON.stringify(mockUser));
    } else {
      // Create a new user for demo purposes
      const newUser: User = {
        id: crypto.randomUUID(),
        email: email.toLowerCase(),
        name: email.split('@')[0],
        role,
        department: role === 'admin' ? 'Human Resources' : 'Engineering',
        position: role === 'admin' ? 'HR Manager' : 'Team Member',
        joinDate: new Date().toISOString().split('T')[0],
      };
      setUser(newUser);
      localStorage.setItem('dayflow_user', JSON.stringify(newUser));
    }
  }, []);

  const signup = useCallback(async (email: string, password: string, name: string, role: UserRole) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const newUser: User = {
      id: crypto.randomUUID(),
      email: email.toLowerCase(),
      name,
      role,
      department: role === 'admin' ? 'Human Resources' : 'Engineering',
      position: role === 'admin' ? 'HR Manager' : 'Team Member',
      joinDate: new Date().toISOString().split('T')[0],
    };
    setUser(newUser);
    localStorage.setItem('dayflow_user', JSON.stringify(newUser));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('dayflow_user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
