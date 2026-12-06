'use client';

import { useState, useEffect } from 'react';

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
}

const STORAGE_KEY = 'jerdesh_user';
const GUEST_KEY = 'jerdesh_guest_skipped';

export function useAuth() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isSkipped, setIsSkipped] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem(STORAGE_KEY);
    const skipped = localStorage.getItem(GUEST_KEY);
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    if (skipped === 'true') {
      setIsSkipped(true);
    }
    setIsLoaded(true);
  }, []);

  const loginOrRegister = (profile: UserProfile) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    localStorage.removeItem(GUEST_KEY);
    setUser(profile);
    setIsSkipped(false);
    window.dispatchEvent(new Event('auth-change'));
  };

  const skipAuth = () => {
    localStorage.setItem(GUEST_KEY, 'true');
    setIsSkipped(true);
    window.dispatchEvent(new Event('auth-change'));
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(GUEST_KEY);
    setUser(null);
    setIsSkipped(false);
    window.dispatchEvent(new Event('auth-change'));
  };

  useEffect(() => {
    const sync = () => {
      const saved = localStorage.getItem(STORAGE_KEY);
      setUser(saved ? JSON.parse(saved) : null);
      setIsSkipped(localStorage.getItem(GUEST_KEY) === 'true');
    };
    window.addEventListener('auth-change', sync);
    return () => window.removeEventListener('auth-change', sync);
  }, []);

  return { user, isSkipped, isLoaded, loginOrRegister, skipAuth, logout };
}
