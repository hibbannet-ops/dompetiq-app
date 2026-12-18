// src/components/AddVaultModal.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useStore } from '@/store/useStore';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddVaultModal({ isOpen, onClose }: Props) {
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [emoji, setEmoji] = useState('🎯');
  const { addVault } = useStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !target) return;

    await addVault({
      name,
      target: parseFloat(target),
      current: 0,
      emoji,
      color: '#a855f7',
      createdAt: new Date(), // ✅ FIX: Tambahkan createdAt
    });

    setName('');
    setTarget('');
    setEmoji('🎯');
    onClose();
  };

  // ============ STYLES ============
  const backdropStyle: React.CSSProperties = {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.5)',
    backdropFilter: 'blur(4px)',
    WebkitBackdropFilter: 'blur(4px)',
    zIndex: 50,
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
  };

  const sheetStyle: React.CSSProperties = {
    background: 'white',
    borderRadius: '24px 24px 0 0',
    padding: '24px',
    width: '100%',
    maxWidth: '672px',
    margin: '0 auto',
    zIndex: 51,
  };

  const handleStyle: React.CSSProperties = {
    width: '48px',
    height: '6px',
    background: '#d1d5db',
    borderRadius: '9999px',
    margin: '0 auto 24px auto',
  };

  const titleStyle: React.CSSProperties = {
    fontSize: '20px',
    fontWeight: 700,
    color: '#0f172a',
    marginBottom: '16px',
    marginTop: 0,
  };

  const formGroupStyle: React.CSSProperties = {
    marginBottom: '14px',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '13px',
    fontWeight: 600,
    color: '#374151',
    marginBottom: '6px',
  };

  const emojiInputStyle: React.CSSProperties = {
    width: '100%',
    padding: '12px',
    fontSize: '24px',
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    outline: 'none',
    textAlign: 'center',
    boxSizing: 'border-box',
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '12px 14px',
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    fontSize: '14px',
    outline: 'none',
    transition: 'border 0.2s',
    boxSizing: 'border-box',
  };

  const submitBtnStyle: React.CSSProperties = {
    width: '100%',
    padding: '14px',
    border: 'none',
    borderRadius: '12px',
    fontWeight: 700,
    fontSize: '15px',
    color: 'white',
    cursor: 'pointer',
    background: 'linear-gradient(135deg, #9333ea 0%, #ec4899 100%)',
    boxShadow: '0 4px 12px rgba(147, 51, 234, 0.3)',
    transition: 'transform 0.15s',
    marginTop: '16px',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={backdropStyle}
          />

          {/* Bottom Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            style={sheetStyle}
          >
            {/* Handle */}
            <div style={handleStyle} />

            {/* Title */}
            <h2 style={titleStyle}>Buat Celengan Baru 🏦</h2>

            <form onSubmit={handleSubmit}>
              {/* Emoji */}
              <div style={formGroupStyle}>
                <label style={labelStyle}>Emoji</label>
                <input
                  type="text"
                  value={emoji}
                  onChange={(e) => setEmoji(e.target.value)}
                  placeholder="🎯"
                  maxLength={2}
                  style={emojiInputStyle}
                />
              </div>

              {/* Name */}
              <div style={formGroupStyle}>
                <label style={labelStyle}>Nama Celengan</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Liburan ke Bali"
                  style={inputStyle}
                  required
                />
              </div>

              {/* Target */}
              <div style={formGroupStyle}>
                <label style={labelStyle}>Target (Rp)</label>
                <input
                  type="number"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  placeholder="10000000"
                  inputMode="numeric"
                  style={inputStyle}
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                style={submitBtnStyle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                Buat Celengan
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}