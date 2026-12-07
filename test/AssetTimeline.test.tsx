import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import AssetTimeline from '../src/components/AssetTimeline';

const items = () => within(screen.getByRole('list', { name: 'Asset history' })).getAllByRole('listitem');

describe('AssetTimeline', () => {
  afterEach(cleanup);

  it('shows sample events for ids 1-3 sorted by date with labels and notes', () => {
    const { container } = render(<AssetTimeline assetId={1} />);
    const li = items();
    expect(li).toHaveLength(4);
    expect(li.map((i) => i.querySelector('strong')?.textContent)).toEqual(['Purchased', 'Assigned', 'Repaired', 'Returned']);
    expect(li[0].textContent).toContain('Ordered from Dell, PO-4471');
    const t = container.querySelector('time')!;
    expect(t.getAttribute('datetime')).toBe('2023-02-14');
    expect(t.textContent).toBe('2023-02-14');
  });

  it('has sample data for ids 2 and 3', () => {
    const { unmount } = render(<AssetTimeline assetId={2} />);
    expect(items()).toHaveLength(3);
    unmount();
    render(<AssetTimeline assetId={3} />);
    expect(items()).toHaveLength(3);
  });

  it('shows the empty message for unknown ids and empty events', () => {
    const { unmount } = render(<AssetTimeline assetId={99} />);
    expect(screen.getByText('No history recorded for this asset.')).toBeTruthy();
    unmount();
    render(<AssetTimeline assetId={1} events={[]} />);
    expect(screen.getByText('No history recorded for this asset.')).toBeTruthy();
  });

  it('uses and sorts the events prop, omitting a missing note', () => {
    render(<AssetTimeline assetId={1} events={[
      { type: 'returned', date: '2024-05-01' },
      { type: 'purchased', date: '2020-01-01', note: 'n' },
    ]} />);
    const li = items();
    expect(li.map((i) => i.querySelector('strong')?.textContent)).toEqual(['Purchased', 'Returned']);
    expect(li[1].querySelector('div')).toBeNull();
  });

  it('reloads when assetId changes but not when only events changes', () => {
    const a = [{ type: 'purchased' as const, date: '2020-01-01' }];
    const b = [{ type: 'repaired' as const, date: '2021-01-01' }];
    const { rerender } = render(<AssetTimeline assetId={1} events={a} />);
    expect(items()[0].textContent).toContain('Purchased');
    rerender(<AssetTimeline assetId={1} events={b} />);
    expect(items()[0].textContent).toContain('Purchased');
    rerender(<AssetTimeline assetId={2} events={b} />);
    expect(items()[0].textContent).toContain('Repaired');
  });
});
