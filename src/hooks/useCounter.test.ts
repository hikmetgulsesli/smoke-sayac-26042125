import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCounter } from './useCounter';

describe('useCounter', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('starts at 0 when no stored value', () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.value).toBe(0);
  });

  it('loads stored value from localStorage', () => {
    localStorage.setItem('smoke-sayac-value', '5');
    const { result } = renderHook(() => useCounter());
    expect(result.current.value).toBe(5);
  });

  it('increments value', () => {
    const { result } = renderHook(() => useCounter());
    act(() => result.current.increment());
    expect(result.current.value).toBe(1);
  });

  it('decrements value but not below 0', () => {
    const { result } = renderHook(() => useCounter());
    act(() => result.current.decrement());
    expect(result.current.value).toBe(0);
    act(() => result.current.increment());
    act(() => result.current.increment());
    act(() => result.current.decrement());
    expect(result.current.value).toBe(1);
  });

  it('resets value to 0', () => {
    const { result } = renderHook(() => useCounter());
    act(() => result.current.increment());
    act(() => result.current.increment());
    act(() => result.current.reset());
    expect(result.current.value).toBe(0);
    expect(result.current.isResetModalOpen).toBe(false);
  });

  it('opens and closes reset modal', () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.isResetModalOpen).toBe(false);
    act(() => result.current.openResetModal());
    expect(result.current.isResetModalOpen).toBe(true);
    act(() => result.current.closeResetModal());
    expect(result.current.isResetModalOpen).toBe(false);
  });

  it('persists value to localStorage', () => {
    const { result } = renderHook(() => useCounter());
    act(() => result.current.increment());
    expect(localStorage.getItem('smoke-sayac-value')).toBe('1');
  });
});
