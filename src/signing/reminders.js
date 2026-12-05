import { findDueSigners } from './due.js';
import { buildSigningLink } from './links.js';
import { buildReminderEmail } from './template.js';

export async function runReminderJob({ store, mailer, baseUrl, now = () => new Date(), logger = console }) {
  const result = { sent: 0, failed: 0 };
  const at = now();
  for (const signer of findDueSigners(store, at)) {
    const request = store.requests.get(signer.requestId);
    try {
      const link = buildSigningLink(baseUrl, request, signer);
      const doc = store.documents.get(request.documentId);
      const { subject, body } = buildReminderEmail({ documentName: doc.name, link });
      await mailer.send({ to: signer.email, subject, body });
    } catch (err) {
      result.failed++;
      logger.error(`reminder failed request=${request.id} signer=${signer.id}: ${err.message}`);
      continue;
    }
    try {
      store.recordReminder(request.id, signer.id, at);
      result.sent++;
    } catch (err) {
      logger.error(`reminder sent but not recorded request=${request.id} signer=${signer.id}: ${err.message}`);
    }
  }
  return result;
}
