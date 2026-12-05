// Minimal in-memory signing data: documents, signature requests (with sent_at), signers.
export class SigningStore {
  constructor() {
    this.documents = new Map();
    this.requests = new Map();
    this.signers = [];
    this.reminders = new Map(); // key `${requestId}:${signerId}` -> reminder_sent_at (unique per request and signer)
  }
  addDocument(doc) { this.documents.set(doc.id, doc); return doc; }
  addRequest(req) { this.requests.set(req.id, req); return req; } // { id, documentId, sentAt: Date }
  addSigner(s) { this.signers.push(s); return s; } // { id, requestId, email, signedAt: Date|null }
  hasReminder(requestId, signerId) { return this.reminders.has(`${requestId}:${signerId}`); }
  recordReminder(requestId, signerId, at) {
    const k = `${requestId}:${signerId}`;
    if (this.reminders.has(k)) throw new Error('reminder already recorded');
    this.reminders.set(k, at);
  }
}
