// Mail interface: { send({ to, subject, body }) -> Promise<void> }. Swap in a real provider adapter.
export class ConsoleMailer {
  async send({ to, subject }) { console.log(`[mail] to=${to} subject=${subject}`); }
}
