import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CounterDisplay } from './CounterDisplay';

describe('CounterDisplay', () => {
  it('renders the value', () => {
    render(<CounterDisplay value={42} />);
    expect(screen.getByRole('status')).toHaveTextContent('42');
  });

  it('renders zero', () => {
    render(<CounterDisplay value={0} />);
    expect(screen.getByRole('status')).toHaveTextContent('0');
  });
});
