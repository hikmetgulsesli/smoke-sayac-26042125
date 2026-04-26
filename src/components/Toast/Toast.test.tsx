import { describe, it, expect, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { Toast } from './Toast';

describe('Toast', () => {
  it('does not render when not visible', () => {
    render(<Toast message="Hata" isVisible={false} onDismiss={() => {}} />);
    expect(screen.queryByText('Hata')).not.toBeInTheDocument();
  });

  it('renders message when visible', () => {
    render(<Toast message="Değer kaydedilemedi." isVisible={true} onDismiss={() => {}} />);
    expect(screen.getByText('Değer kaydedilemedi.')).toBeInTheDocument();
  });

  it('auto-dismisses after duration', () => {
    vi.useFakeTimers();
    const onDismiss = vi.fn();
    render(<Toast message="Hata" isVisible={true} onDismiss={onDismiss} duration={2000} />);
    expect(screen.getByText('Hata')).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(2500));
    expect(onDismiss).toHaveBeenCalled();
    vi.useRealTimers();
  });
});
