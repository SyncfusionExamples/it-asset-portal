export const REMINDER_AFTER_MS = 72 * 60 * 60 * 1000;

export function findDueSigners(store, now) {
  return store.signers.filter((signer) => {
    if (signer.signedAt) return false;
    const req = store.requests.get(signer.requestId);
    if (!req) return false;
    if (now.getTime() - req.sentAt.getTime() < REMINDER_AFTER_MS) return false;
    return !store.hasReminder(req.id, signer.id);
  });
}
