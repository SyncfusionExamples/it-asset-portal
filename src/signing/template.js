export function buildReminderEmail({ documentName, link }) {
  return {
    subject: `A friendly reminder to sign "${documentName}"`,
    body: `Hi,\n\nJust a gentle reminder that "${documentName}" is still waiting for your signature.\nWhenever you have a moment, you can sign it here:\n${link}\n\nThank you!`,
  };
}
