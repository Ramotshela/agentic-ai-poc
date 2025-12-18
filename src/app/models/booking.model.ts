export type TimeOfDay = 'morning' | 'afternoon' | 'evening';
export type AppointmentType = 'dentist' | 'gp' | 'physio';

export interface Booking {
  id?: string;
  name?: string;
  phone?: string;
  email?: string;
  appointmentType: AppointmentType;
  appointmentDate: string;
  timeOfDay?: TimeOfDay;
  createdAt?: string;
}
