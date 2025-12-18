import { Booking } from './booking.model';

export interface AgentResult {
  reply: string;
  patch?: Partial<Booking>;
  autoSubmit?: boolean;
}
