import { describe, it, expect, beforeEach } from 'vitest';
import { getStorageValue, setStorageValue } from '../utils/storage';

describe('storage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns null when no value is stored', () => {
    expect(getStorageValue()).toBeNull();
  });

  it('returns stored value', () => {
    localStorage.setItem('smoke-sayac-value', '42');
    expect(getStorageValue()).toBe(42);
  });

  it('returns null for invalid JSON', () => {
    localStorage.setItem('smoke-sayac-value', 'invalid');
    expect(getStorageValue()).toBeNull();
  });

  it('returns null for negative numbers', () => {
    localStorage.setItem('smoke-sayac-value', '-5');
    expect(getStorageValue()).toBeNull();
  });

  it('saves and retrieves value', () => {
    expect(setStorageValue(10)).toBe(true);
    expect(getStorageValue()).toBe(10);
  });
});
