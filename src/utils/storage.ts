const STORAGE_KEY = 'smoke-sayac-value';

export function getStorageValue(): number | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed === 'number' && parsed >= 0) return parsed;
    return null;
  } catch {
    return null;
  }
}

export function setStorageValue(value: number): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
