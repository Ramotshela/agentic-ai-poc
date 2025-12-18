export interface Booking {
  id: string;
  name?: string;
  phone?: string;
  email?: string;
  appointmentType?: string;
  appointmentDate?: string;
  timeOfDay?: string;
  createdAt: string;
}

// In-memory storage for bookings
export const bookingsDb: Booking[] = [];
