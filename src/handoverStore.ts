// In-memory store for recorded handovers.
export type Handover = {
  asset: string;
  from: string;
  to: string;
  date: string;
  notes: string;
};

export const handovers: Handover[] = [];

export function addHandover(handover: Handover): Handover {
  handovers.push(handover);
  return handover;
}
