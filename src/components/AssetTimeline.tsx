import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

export type EventType = 'purchased' | 'assigned' | 'repaired' | 'returned';

export interface TimelineEvent {
  type: EventType;
  date: string;
  note?: string;
}

interface Props {
  assetId: number;
  events?: TimelineEvent[];
}

const LABELS: Record<EventType, string> = { purchased: 'Purchased', assigned: 'Assigned', repaired: 'Repaired', returned: 'Returned' };

const SAMPLE_EVENTS: Record<number, TimelineEvent[]> = {
  1: [
    { type: 'purchased', date: '2023-02-14', note: 'Ordered from Dell, PO-4471' },
    { type: 'assigned', date: '2023-02-20', note: 'Assigned to Priya Nair (Finance)' },
    { type: 'repaired', date: '2024-06-03', note: 'Battery replaced under warranty' },
    { type: 'returned', date: '2025-01-10', note: 'Returned at end of contract' },
  ],
  2: [
    { type: 'purchased', date: '2022-09-01', note: 'Rack server, PO-3902' },
    { type: 'assigned', date: '2022-09-15', note: 'Deployed to Data Center 1' },
    { type: 'repaired', date: '2024-03-22', note: 'Replaced failed PSU' },
  ],
  3: [
    { type: 'purchased', date: '2021-05-11', note: 'PO-2810' },
    { type: 'assigned', date: '2021-05-18', note: 'Assigned to Tom Weber (Design)' },
    { type: 'returned', date: '2024-11-30', note: 'Screen flicker reported' },
  ],
};

export default function AssetTimeline({ assetId, events: eventsProp }: Props) {
  const [events, setEvents] = useState<TimelineEvent[]>([]);

  // Reload only when assetId changes (an events change alone does not reload, as before).
  useEffect(() => {
    setEvents((eventsProp || SAMPLE_EVENTS[assetId] || [])
      .slice()
      .sort((a, b) => a.date.localeCompare(b.date)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assetId]);

  if (events.length === 0) {
    return <p>No history recorded for this asset.</p>;
  }
  return (
    <ol aria-label="Asset history" style={{ listStyle: 'none', margin: 0, padding: '0 0 0 12px', borderLeft: '2px solid #bbb' }}>
      {events.map((e) => (
        <li key={e.type + e.date} style={{ position: 'relative', padding: '0 0 16px 16px' }}>
          <span
            aria-hidden="true"
            style={{ position: 'absolute', left: -20, top: 4, width: 12, height: 12, borderRadius: '50%', background: '#2b6cb0' }}
          />
          <strong>{LABELS[e.type]}</strong> <time dateTime={e.date}>{e.date}</time>
          {e.note && <div>{e.note}</div>}
        </li>
      ))}
    </ol>
  );
}

AssetTimeline.propTypes = {
  assetId: PropTypes.number.isRequired,
  events: PropTypes.arrayOf(
    PropTypes.shape({
      type: PropTypes.oneOf(['purchased', 'assigned', 'repaired', 'returned']).isRequired,
      date: PropTypes.string.isRequired,
      note: PropTypes.string,
    })
  ),
};
