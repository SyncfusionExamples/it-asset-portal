import { useState } from 'react';
import { addHandover } from '../handoverStore.js';

// Prototype: helpers copied from Handover.jsx on purpose (not shared).
const emptyForm = { asset: '', from: '', to: '', date: '', notes: '' };

function validate(form) {
  const errors = {};
  if (!form.asset.trim()) errors.asset = 'Asset is required';
  if (!form.from.trim()) errors.from = 'From is required';
  if (!form.to.trim()) errors.to = 'To is required';
  if (!form.date) errors.date = 'Date is required';
  if (form.from.trim() && form.from.trim() === form.to.trim()) errors.to = 'To must differ from From';
  return errors;
}

export default function QuickHandover() {
  const [form, setForm] = useState(emptyForm);
  const [recorded, setRecorded] = useState(false);

  const update = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    setRecorded(false);
  };

  // Prototype: no validation gate; a valid submission is still saved like Handover.jsx does.
  const submit = (e) => {
    e.preventDefault();
    if (Object.keys(validate(form)).length === 0) {
      addHandover({ ...form, asset: form.asset.trim(), from: form.from.trim(), to: form.to.trim() });
    }
    setForm(emptyForm);
    setRecorded(true);
  };

  return (
    <main style={{ maxWidth: 480, margin: '24px auto', padding: '0 16px' }}>
      <h1>Quick handover</h1>
      <form onSubmit={submit} noValidate>
        <div style={{ display: 'grid', gap: 12 }}>
          <label>
            Asset
            <input value={form.asset} onChange={update('asset')} style={{ display: 'block', width: '100%' }} />
          </label>
          <label>
            From
            <input value={form.from} onChange={update('from')} style={{ display: 'block', width: '100%' }} />
          </label>
          <label>
            To
            <input value={form.to} onChange={update('to')} style={{ display: 'block', width: '100%' }} />
          </label>
          <label>
            Date
            <input type="date" value={form.date} onChange={update('date')} style={{ display: 'block', width: '100%' }} />
          </label>
          <label>
            Notes
            <textarea value={form.notes} onChange={update('notes')} rows={3} style={{ display: 'block', width: '100%' }} />
          </label>
          <div>
            <button type="submit">Submit</button>
          </div>
          {recorded && <p role="status" style={{ color: '#1b5e20' }}>Handover recorded</p>}
        </div>
      </form>
    </main>
  );
}
