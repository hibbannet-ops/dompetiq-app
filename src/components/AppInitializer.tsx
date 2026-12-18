// src/components/AppInitializer.tsx
'use client';

import { useEffect } from 'react';
import { seedDatabase } from '@/lib/seed';
import { useStore } from '@/store/useStore';

export default function AppInitializer() {
  const loadData = useStore((s) => s.loadData);
  useEffect(() => {
    (async () => {
      await seedDatabase();
      await loadData();
    })();
  }, [loadData]);
  return null;
}
