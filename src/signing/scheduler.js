import { runReminderJob } from './reminders.js';

// Run on a single instance only.
export function startReminderScheduler(deps, intervalMs = 60 * 60 * 1000) {
  const tick = () => runReminderJob(deps).catch((e) => (deps.logger ?? console).error(`reminder job error: ${e.message}`));
  const timer = setInterval(tick, intervalMs);
  timer.unref?.();
  return { stop: () => clearInterval(timer), runNow: tick };
}
