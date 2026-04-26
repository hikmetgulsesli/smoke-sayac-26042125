import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CounterControls } from './CounterControls';

describe('CounterControls', () => {
  it('renders three buttons', () => {
    render(<CounterControls onIncrement={() => {}} onDecrement={() => {}} onReset={() => {}} />);
    expect(screen.getByLabelText('Arttır')).toBeInTheDocument();
    expect(screen.getByLabelText('Azalt')).toBeInTheDocument();
    expect(screen.getByLabelText('Sıfırla')).toBeInTheDocument();
  });

  it('calls onIncrement when Arttır clicked', () => {
    let called = false;
    render(<CounterControls onIncrement={() => { called = true; }} onDecrement={() => {}} onReset={() => {}} />);
    fireEvent.click(screen.getByLabelText('Arttır'));
    expect(called).toBe(true);
  });

  it('calls onDecrement when Azalt clicked', () => {
    let called = false;
    render(<CounterControls onIncrement={() => {}} onDecrement={() => { called = true; }} onReset={() => {}} />);
    fireEvent.click(screen.getByLabelText('Azalt'));
    expect(called).toBe(true);
  });

  it('calls onReset when Sıfırla clicked', () => {
    let called = false;
    render(<CounterControls onIncrement={() => {}} onDecrement={() => {}} onReset={() => { called = true; }} />);
    fireEvent.click(screen.getByLabelText('Sıfırla'));
    expect(called).toBe(true);
  });
});
