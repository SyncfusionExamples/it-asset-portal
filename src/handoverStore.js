// In-memory store for recorded handovers.
export const handovers = [];

export function addHandover(handover) {
  handovers.push(handover);
  return handover;
}
