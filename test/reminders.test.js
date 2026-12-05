import { test } from 'vitest';
import assert from 'node:assert/strict';
import { SigningStore } from '../src/signing/store.js';
import { findDueSigners } from '../src/signing/due.js';
import { buildReminderEmail } from '../src/signing/template.js';
import { buildSigningLink } from '../src/signing/links.js';
import { runReminderJob } from '../src/signing/reminders.js';
import { startReminderScheduler } from '../src/signing/scheduler.js';

const H = 3600 * 1000;
const sent = new Date('2024-01-01T00:00:00Z');
function setup({ signedAt = null } = {}) {
  const s = new SigningStore();
  s.addDocument({ id: 'd1', name: 'NDA' });
  s.addRequest({ id: 'r1', documentId: 'd1', sentAt: sent });
  s.addSigner({ id: 's1', requestId: 'r1', email: 'a@x.com', signedAt });
  return s;
}
const at = (h) => new Date(sent.getTime() + h * H);
const quiet = { error() {} };

test('due: exactly 72h', () => assert.equal(findDueSigners(setup(), at(72)).length, 1));
test('due: under 72h', () => assert.equal(findDueSigners(setup(), at(71.9)).length, 0));
test('due: already signed', () => assert.equal(findDueSigners(setup({ signedAt: at(1) }), at(100)).length, 0));
test('due: already reminded', () => {
  const s = setup(); s.recordReminder('r1', 's1', at(72));
  assert.equal(findDueSigners(s, at(100)).length, 0);
});
test('reminder record is unique', () => {
  const s = setup(); s.recordReminder('r1', 's1', at(72));
  assert.throws(() => s.recordReminder('r1', 's1', at(73)));
});
test('template has name and link', () => {
  const m = buildReminderEmail({ documentName: 'NDA', link: 'https://x/sign/1' });
  assert.match(m.subject, /NDA/); assert.match(m.body, /NDA/); assert.match(m.body, /https:\/\/x\/sign\/1/);
});
test('link builder fails without base url', () => assert.throws(() => buildSigningLink('', { id: 'r' }, { id: 's' })));
test('job: sends once when run twice', async () => {
  const s = setup(); const mails = [];
  const deps = { store: s, mailer: { send: async (m) => mails.push(m) }, baseUrl: 'https://x', now: () => at(80), logger: quiet };
  await runReminderJob(deps); await runReminderJob(deps);
  assert.equal(mails.length, 1);
  assert.match(mails[0].body, /https:\/\/x\/sign\/r1\/s1/);
});
test('job: mail failure leaves no record, other signers continue', async () => {
  const s = setup(); s.addSigner({ id: 's2', requestId: 'r1', email: 'b@x.com', signedAt: null });
  const mailer = { send: async (m) => { if (m.to === 'a@x.com') throw new Error('boom'); } };
  const r = await runReminderJob({ store: s, mailer, baseUrl: 'https://x', now: () => at(80), logger: quiet });
  assert.deepEqual(r, { sent: 1, failed: 1 });
  assert.equal(s.hasReminder('r1', 's1'), false);
});
test('job: link failure sends nothing', async () => {
  const s = setup(); let n = 0;
  const r = await runReminderJob({ store: s, mailer: { send: async () => n++ }, baseUrl: '', now: () => at(80), logger: quiet });
  assert.equal(n, 0); assert.equal(r.failed, 1); assert.equal(s.hasReminder('r1', 's1'), false);
});
test('scheduler runNow triggers the job', async () => {
  const mails = [];
  const sch = startReminderScheduler({ store: setup(), mailer: { send: async (m) => mails.push(m) }, baseUrl: 'https://x', now: () => at(80), logger: quiet });
  await sch.runNow(); sch.stop();
  assert.equal(mails.length, 1);
});
