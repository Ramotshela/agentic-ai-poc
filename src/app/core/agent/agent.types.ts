import { AppointmentType, TimeOfDay } from '../../models';

export interface BookingIntent {
  appointmentType?: AppointmentType;
  appointmentDate?: string;
  timeOfDay?: TimeOfDay;
  reply: string;
}

export interface FieldConfidence {
  field: string;
  value: string;
  confidence: number; // 0.0 -> 1.0
}

export interface BookingIntentResult {
  fields: FieldConfidence[];
  reply: string;
}

export interface FieldExtraction {
  field: string;
  value: string;
  confidence: number;
}

export interface IntentResult {
  fields: FieldExtraction[];
}

export interface AgentReply {
reply: string;
completed: boolean;
}
