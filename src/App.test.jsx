import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App.jsx';

const renderAt = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);

describe('Warranty expiring', () => {
  it('shows the count on the Dashboard tile and leaves the existing tile', () => {
    renderAt('/');
    const tile = screen.getByRole('button', { name: /Warranty expiring/ });
    expect(within(tile).getByText('2')).toBeInTheDocument();
    expect(screen.getByText('Total assets')).toBeInTheDocument();
  });

  it('opens Assets with the filter on when the tile is selected', async () => {
    renderAt('/');
    await userEvent.click(screen.getByRole('button', { name: /Warranty expiring/ }));
    expect(screen.getByRole('checkbox', { name: 'Warranty expiring' })).toBeChecked();
    expect(screen.getAllByRole('row')).toHaveLength(3);
    expect(screen.queryByText('Server B')).not.toBeInTheDocument();
  });

  it('toggles the quick filter and keeps the columns', async () => {
    renderAt('/assets');
    expect(screen.getAllByRole('row')).toHaveLength(6);
    const box = screen.getByRole('checkbox', { name: 'Warranty expiring' });
    await userEvent.click(box);
    expect(screen.getAllByRole('row')).toHaveLength(3);
    await userEvent.click(box);
    expect(screen.getAllByRole('row')).toHaveLength(6);
    expect(screen.getAllByRole('columnheader').map((h) => h.textContent)).toEqual(['Name', 'Type', 'Warranty end']);
  });
});
