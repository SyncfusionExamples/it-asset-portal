import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createServer } from '../server/app.js';
import { assets } from '../server/data.js';
import App from '../src/App.jsx';

let server;
beforeAll(async () => {
  server = createServer(assets);
  await new Promise((r) => server.listen(0, r));
  const base = `http://localhost:${server.address().port}`;
  const realFetch = globalThis.fetch;
  globalThis.fetch = (u, o) => realFetch(u.startsWith('/') ? base + u : u, o);
});
afterAll(() => server.close());
beforeEach(() => window.history.pushState({}, '', '/'));

const rows = () => screen.getAllByRole('row').slice(1);

describe('Dashboard', () => {
  it('keeps existing tiles and shows the warranty count', async () => {
    render(<App />);
    expect(await screen.findByText('Total assets')).toBeInTheDocument();
    expect(screen.getByText('Active assets')).toBeInTheDocument();
    expect(screen.getByTestId('warranty-count')).toHaveTextContent('2');
  });

  it('shows 0 when nothing is expiring', async () => {
    const saved = assets.splice(0, assets.length, ...assets.filter((a) => a.id > 2 ));
    render(<App />);
    expect(await screen.findByTestId('warranty-count')).toHaveTextContent('0');
    assets.splice(0, assets.length, ...saved);
  });

  it('opens Assets with the filter on when the tile is selected', async () => {
    render(<App />);
    await userEvent.click(await screen.findByRole('button', { name: /Warranty expiring/ }));
    const toggle = await screen.findByRole('button', { name: 'Warranty expiring', pressed: true });
    expect(toggle).toBeInTheDocument();
    expect(window.location.search).toContain('filter=warranty_expiring');
    await screen.findByText('Dell Latitude 7440');
    expect(rows()).toHaveLength(2);
  });
});

describe('Assets grid', () => {
  it('toggles the quick filter and keeps columns', async () => {
    window.history.pushState({}, '', '/?view=assets');
    render(<App />);
    await screen.findByText('Dell UltraSharp U2723');
    expect(rows()).toHaveLength(5);
    expect(screen.getAllByRole('columnheader').map((h) => h.textContent))
      .toEqual(['Name', 'Type', 'Status', 'Warranty end']);
    await userEvent.click(screen.getByRole('button', { name: 'Warranty expiring' }));
    await screen.findByRole('button', { name: 'Warranty expiring', pressed: true });
    await vi.waitFor(() => expect(rows()).toHaveLength(2));
    await userEvent.click(screen.getByRole('button', { name: 'Warranty expiring' }));
    await vi.waitFor(() => expect(rows()).toHaveLength(5));
  });
});
