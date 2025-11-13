import React, { createContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type User = {
  name: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (params: { email: string; password: string }) => Promise<User>;
  signup: (params: { name: string; email: string; password: string }) => Promise<User>;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_KEY = '@RNAuth:users';
const AUTH_KEY = '@RNAuth:currentUser';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    (async () => {
      try {
        const json = await AsyncStorage.getItem(AUTH_KEY);
        if (json) setUser(JSON.parse(json));
      } catch (e) {
        console.warn('Failed to restore user', e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const readUsers = async (): Promise<Array<{ name: string; email: string; password: string }>> => {
    const json = await AsyncStorage.getItem(USERS_KEY);
    return json ? JSON.parse(json) : [];
  };

  const persistUsers = async (users: Array<{ name: string; email: string; password: string }>) => {
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
  };

  const login = async ({ email, password }: { email: string; password: string }) => {
    if (!email || !password) throw new Error('Missing fields');
    const users = await readUsers();
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!found || found.password !== password) throw new Error('Incorrect credentials');
    const u = { name: found.name, email: found.email };
    setUser(u);
    await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(u));
    return u;
  };

  const signup = async ({ name, email, password }: { name: string; email: string; password: string }) => {
    if (!name || !email || !password) throw new Error('Missing fields');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('Invalid email');
    if (password.length < 6) throw new Error('Password must be at least 6 characters');
    const users = await readUsers();
    const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) throw new Error('Email already registered');
    const newUser = { name, email, password };
    const updated = [...users, newUser];
    await persistUsers(updated);
    const u = { name, email };
    setUser(u);
    await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(u));
    return u;
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem(AUTH_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};