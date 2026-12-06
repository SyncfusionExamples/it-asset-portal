import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import QuickHandover from '../src/pages/QuickHandover.jsx';
import Handover from '../src/pages/Handover.jsx';
import handoverSrc from '../src/pages/Handover.jsx?raw';
import quickSrc from '../src/pages/QuickHandover.jsx?raw';
import { handovers } from '../src/handoverStore.js';

beforeEach(() => {
  handovers.length = 0;
});
afterEach(cleanup);

const field = (label: string) => screen.getByLabelText(new RegExp('^' + label)) as HTMLInputElement;
const fill = (values: Record<string, string>) => {
  for (const [label, value] of Object.entries(values)) {
    fireEvent.change(field(label), { target: { value } });
  }
};
const submit = () => fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
const valid = { Asset: 'Laptop A', From: 'Ana', To: 'Ben', Date: '2024-05-01', Notes: ' keep  ' };

describe('Quick handover: valid submission', () => {
  it('stores trimmed values, keeps notes, shows the banner and clears the form', () => {
    render(<QuickHandover />);
    fill({ ...valid, Asset: '  Laptop A ', From: ' Ana ', To: ' Ben ' });
    submit();
    expect(handovers).toEqual([
      { asset: 'Laptop A', from: 'Ana', to: 'Ben', date: '2024-05-01', notes: ' keep  ' },
    ]);
    expect(screen.getByText('Handover recorded')).toBeInTheDocument();
    for (const l of ['Asset', 'From', 'To', 'Date', 'Notes']) expect(field(l).value).toBe('');
  });
});

describe('Handover: valid submission', () => {
  it('stores trimmed values and shows Handover saved', () => {
    render(<Handover />);
    fill({ ...valid, Asset: '  Laptop A ', From: ' Ana ', To: ' Ben ' });
    submit();
    expect(handovers).toEqual([
      { asset: 'Laptop A', from: 'Ana', to: 'Ben', date: '2024-05-01', notes: ' keep  ' },
    ]);
    expect(screen.getByText('Handover saved')).toBeInTheDocument();
  });
});

describe('Quick handover: required fields', () => {
  it('shows a message next to each empty field and records nothing', () => {
    render(<QuickHandover />);
    submit();
    for (const m of ['Asset is required', 'From is required', 'To is required', 'Date is required']) {
      expect(screen.getByText(m)).toBeInTheDocument();
    }
    expect(handovers).toHaveLength(0);
    expect(screen.queryByText('Handover recorded')).not.toBeInTheDocument();
  });

  it('keeps entered values and clears a message when its field changes', () => {
    render(<QuickHandover />);
    fill({ From: 'Ana' });
    submit();
    expect(field('From').value).toBe('Ana');
    expect(screen.getByText('To is required')).toBeInTheDocument();
    fill({ To: 'Ben' });
    expect(screen.queryByText('To is required')).not.toBeInTheDocument();
    expect(screen.getByText('Date is required')).toBeInTheDocument();
  });
});

describe('same person as From and To', () => {
  it.each([
    ['Ana', 'Ana'],
    ['Ana', 'ana'],
    [' Ana ', 'ANA '],
  ])('blocks From %j and To %j', (from, to) => {
    render(<QuickHandover />);
    fill({ ...valid, From: from, To: to });
    submit();
    expect(screen.getByText('To must differ from From')).toBeInTheDocument();
    expect(handovers).toHaveLength(0);
    expect(screen.queryByText('Handover recorded')).not.toBeInTheDocument();
  });

  it('accepts different persons', () => {
    render(<QuickHandover />);
    fill(valid);
    submit();
    expect(screen.queryByText('To must differ from From')).not.toBeInTheDocument();
    expect(handovers).toHaveLength(1);
  });

  it('main page blocks a case-only difference too', () => {
    render(<Handover />);
    fill({ ...valid, From: 'Ana', To: 'ana' });
    submit();
    expect(screen.getByText('To must differ from From')).toBeInTheDocument();
    expect(handovers).toHaveLength(0);
  });
});

describe('missing asset', () => {
  it('shows Asset is required next to Asset and records nothing', () => {
    render(<QuickHandover />);
    fill({ ...valid, Asset: '   ' });
    submit();
    expect(screen.getByText('Asset is required')).toBeInTheDocument();
    expect(handovers).toHaveLength(0);
    expect(screen.queryByText('Handover recorded')).not.toBeInTheDocument();
  });
});

describe('unknown asset', () => {
  it("shows Asset 'X' is not recognised and records nothing", () => {
    render(<QuickHandover />);
    fill({ ...valid, Asset: ' laptop a ' });
    submit();
    expect(screen.getByText("Asset 'laptop a' is not recognised")).toBeInTheDocument();
    expect(handovers).toHaveLength(0);
    expect(screen.queryByText('Handover recorded')).not.toBeInTheDocument();
  });

  it('accepts an asset name from the list', () => {
    render(<QuickHandover />);
    fill({ ...valid, Asset: 'Laptop A' });
    submit();
    expect(screen.queryByText(/is not recognised/)).not.toBeInTheDocument();
    expect(handovers).toHaveLength(1);
  });

  it('main page does not check the asset', () => {
    render(<Handover />);
    fill({ ...valid, Asset: 'laptop a' });
    submit();
    expect(screen.queryByText(/is not recognised/)).not.toBeInTheDocument();
    expect(handovers).toHaveLength(1);
  });
});

describe('shared form rules', () => {
  it.each([['Handover', handoverSrc], ['QuickHandover', quickSrc]])('%s imports emptyForm and validate from handoverForm.js', (_page, src) => {
    expect(src).toMatch(/import \{[^}]*emptyForm[^}]*validate[^}]*\} from '..\/handoverForm\.js'/);
    expect(src).not.toMatch(/(const|function)\s+(emptyForm|validate)\b/);
  });
});
