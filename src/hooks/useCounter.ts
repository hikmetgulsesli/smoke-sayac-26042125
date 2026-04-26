import { useState, useEffect, useCallback } from 'react';
import { getStorageValue, setStorageValue } from '../utils/storage';

export interface UseCounterReturn {
  value: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  error: string | null;
  clearError: () => void;
  isResetModalOpen: boolean;
  openResetModal: () => void;
  closeResetModal: () => void;
}

export function useCounter(): UseCounterReturn {
  const [value, setValue] = useState<number>(() => {
    const stored = getStorageValue();
    return stored ?? 0;
  });
  const [error, setError] = useState<string | null>(null);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);

  useEffect(() => {
    const saved = setStorageValue(value);
    if (!saved) {
      setError('Değer kaydedilemedi.');
    }
  }, [value]);

  const increment = useCallback(() => {
    setValue((v) => v + 1);
    setError(null);
  }, []);

  const decrement = useCallback(() => {
    setValue((v) => Math.max(0, v - 1));
    setError(null);
  }, []);

  const reset = useCallback(() => {
    setValue(0);
    setError(null);
    setIsResetModalOpen(false);
  }, []);

  const openResetModal = useCallback(() => setIsResetModalOpen(true), []);
  const closeResetModal = useCallback(() => setIsResetModalOpen(false), []);
  const clearError = useCallback(() => setError(null), []);

  return {
    value,
    increment,
    decrement,
    reset,
    error,
    clearError,
    isResetModalOpen,
    openResetModal,
    closeResetModal,
  };
}
