import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../src/App.jsx';

beforeEach(() => window.history.pushState({}, '', '/'));

describe('app navigation', () => {
  it('links Asset history and Assets, and filters by Warranty expiring', async () => {
    render(<App />);
    expect(screen.getByRole('link', { name: 'Asset history' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('link', { name: 'Assets' }));
    expect(screen.getByRole('heading', { name: 'Assets' })).toBeInTheDocument();
    const rows = () => screen.getAllByRole('row');
    expect(rows()).toHaveLength(6);
    const box = screen.getByRole('checkbox', { name: 'Warranty expiring' });
    fireEvent.click(box);
    expect(rows()).toHaveLength(3);
    expect(screen.queryByText('Server B')).not.toBeInTheDocument();
    fireEvent.click(box);
    expect(rows()).toHaveLength(6);
    fireEvent.click(screen.getByRole('link', { name: 'Asset history' }));
    expect(screen.queryByRole('heading', { name: 'Assets' })).not.toBeInTheDocument();
    expect(document.querySelector('.e-grid')).toBeInTheDocument();
  });
});
