// src/components/Toast.tsx
'use client';

import { useEffect } from 'react';
import { CheckCircle } from 'lucide-react';
import { useStore } from '@/store/useStore';

export default function Toast() {
  const toast = useStore((s) => s.toast);
  const clearToast = useStore((s) => s.clearToast);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(clearToast, 2500);
    return () => clearTimeout(t);
  }, [toast, clearToast]);

  if (!toast) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 20,
        left: '50%',
        transform: 'translateX(-50%)',
        background: '#0f172a',
        color: 'white',
        padding: '12px 20px',
        borderRadius: '14px',
        zIndex: 11000,
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
        fontSize: '14px',
        fontWeight: 600,
      }}
    >
      <CheckCircle size={18} color="#10b981" />
      {toast}
    </div>
  );
}
