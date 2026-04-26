import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ResetConfirmModal } from './ResetConfirmModal';

describe('ResetConfirmModal', () => {
  it('does not render when closed', () => {
    render(<ResetConfirmModal isOpen={false} onConfirm={() => {}} onCancel={() => {}} />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders when open', () => {
    render(<ResetConfirmModal isOpen={true} onConfirm={() => {}} onCancel={() => {}} />);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Sıfırlama Onayı')).toBeInTheDocument();
  });

  it('calls onConfirm when Sıfırla clicked', () => {
    let confirmed = false;
    render(<ResetConfirmModal isOpen={true} onConfirm={() => { confirmed = true; }} onCancel={() => {}} />);
    fireEvent.click(screen.getByText('Sıfırla'));
    expect(confirmed).toBe(true);
  });

  it('calls onCancel when İptal clicked', () => {
    let cancelled = false;
    render(<ResetConfirmModal isOpen={true} onConfirm={() => {}} onCancel={() => { cancelled = true; }} />);
    fireEvent.click(screen.getByText('İptal'));
    expect(cancelled).toBe(true);
  });
});
