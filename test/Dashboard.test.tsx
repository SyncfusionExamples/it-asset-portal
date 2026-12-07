import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import Dashboard from '../src/Dashboard';

function Where() {
  const { pathname, search } = useLocation();
  return <div data-testid="where">{pathname + search}</div>;
}

function renderDashboard() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="*" element={<Where />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('Dashboard', () => {
  afterEach(cleanup);

  it('renders the heading', () => {
    renderDashboard();
    expect(screen.getByRole('heading', { level: 1, name: 'Dashboard' })).toBeInTheDocument();
  });

  it('shows the total assets count as a non-button tile', () => {
    renderDashboard();
    const tile = screen.getByText('Total assets').closest('.tile') as HTMLElement;
    expect(tile.tagName).toBe('DIV');
    expect(tile).toHaveTextContent('Total assets5');
  });

  it('shows the warranty expiring count as a button', () => {
    renderDashboard();
    const button = screen.getByRole('button', { name: /Warranty expiring/ });
    expect(button).toHaveClass('tile');
    expect(button).toHaveTextContent('Warranty expiring2');
  });

  it('navigates to the warranty-expiring filter on click', () => {
    renderDashboard();
    fireEvent.click(screen.getByRole('button', { name: /Warranty expiring/ }));
    expect(screen.getByTestId('where')).toHaveTextContent('/assets?filter=warranty-expiring');
  });
});
