'use client';

import { useState, useEffect } from 'react';

const FAVORITES_KEY = 'jerdesh_favorites';

export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => {
      try {
        const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
        setFavoriteIds(Array.isArray(saved) ? saved : []);
      } catch {
        setFavoriteIds([]);
      }
    };

    sync();
    window.addEventListener('favorites-change', sync);
    return () => window.removeEventListener('favorites-change', sync);
  }, []);

  const toggleFavorite = (id: string) => {
    const current: string[] = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
    const updated = current.includes(id)
      ? current.filter((item) => item !== id)
      : [id, ...current];

    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    setFavoriteIds(updated);
    window.dispatchEvent(new Event('favorites-change'));
  };

  const isFavorite = (id: string) => favoriteIds.includes(id);

  return { favoriteIds, toggleFavorite, isFavorite };
}
