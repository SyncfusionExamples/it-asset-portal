import { useState } from 'react';
import { addHandover } from '../handoverStore.js';
import { assets } from '../assetsData.js';
import { emptyForm, validate } from '../handoverForm.js';

const assetNames = assets.map((a) => a.name);

export default function QuickHandover() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [recorded, setRecorded] = useState(false);

  const update = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    setErrors({ ...errors, [field]: undefined });
    setRecorded(false);
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validate(form, assetNames);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    addHandover({ ...form, asset: form.asset.trim(), from: form.from.trim(), to: form.to.trim() });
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
            {errors.asset && <span role="alert" style={{ color: '#b00020' }}>{errors.asset}</span>}
          </label>
          <label>
            From
            <input value={form.from} onChange={update('from')} style={{ display: 'block', width: '100%' }} />
            {errors.from && <span role="alert" style={{ color: '#b00020' }}>{errors.from}</span>}
          </label>
          <label>
            To
            <input value={form.to} onChange={update('to')} style={{ display: 'block', width: '100%' }} />
            {errors.to && <span role="alert" style={{ color: '#b00020' }}>{errors.to}</span>}
          </label>
          <label>
            Date
            <input type="date" value={form.date} onChange={update('date')} style={{ display: 'block', width: '100%' }} />
            {errors.date && <span role="alert" style={{ color: '#b00020' }}>{errors.date}</span>}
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
