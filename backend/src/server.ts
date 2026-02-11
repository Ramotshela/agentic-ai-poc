import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { bookingsDb, Booking } from './storage';
import dotenv from 'dotenv';
dotenv.config();

const assistantRoute = require('./routes/assistant.route.ts');
const app = express();
app.use(cors());
app.use(bodyParser.json());

// Health
app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/api/assistant', assistantRoute);
// Create booking
app.post('/bookings', (req, res) => {
  const payload = req.body as Partial<Booking>;
  if (!payload.appointmentType || !payload.appointmentDate) {
    return res.status(400).json({
      error: 'Missing required fields: appointmentType and appointmentDate',
    });
  }

  const booking: Booking = {
    id: Date.now().toString(),
    name: payload.name,
    phone: payload.phone,
    email: payload.email,
    appointmentType: payload.appointmentType,
    appointmentDate: payload.appointmentDate,
    timeOfDay: payload.timeOfDay,
    createdAt: new Date().toISOString(),
  };
  bookingsDb.push(booking);
  res.status(201).json(booking);
});

// Get all bookings
app.get('/bookings', (_req, res) => {
  res.json(bookingsDb);
});

// Get single booking
app.get('/bookings/:id', (req, res) => {
  const booking = bookingsDb.find((b) => b.id === req.params.id);
  if (!booking) return res.status(404).json({ error: 'Booking not found' });
  res.json(booking);
});

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;
app.listen(PORT, () => console.log(`Mock API running on port ${PORT}`));
