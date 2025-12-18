import { AppointmentType, TimeOfDay } from '../../models';

export interface BookingIntent {
  appointmentType?: AppointmentType;
  appointmentDate?: string;
  timeOfDay?: TimeOfDay;
  reply: string;
}
