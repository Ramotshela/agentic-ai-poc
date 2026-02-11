"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const body_parser_1 = __importDefault(require("body-parser"));
const cors_1 = __importDefault(require("cors"));
const storage_1 = require("./storage");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const assistantRoute = require('./routes/assistant.route.js');
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(body_parser_1.default.json());
// Health
app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/api/assistant', assistantRoute);
// Create booking
app.post('/bookings', (req, res) => {
    const payload = req.body;
    if (!payload.appointmentType || !payload.appointmentDate) {
        return res.status(400).json({
            error: 'Missing required fields: appointmentType and appointmentDate',
        });
    }
    const booking = {
        id: Date.now().toString(),
        name: payload.name,
        phone: payload.phone,
        email: payload.email,
        appointmentType: payload.appointmentType,
        appointmentDate: payload.appointmentDate,
        timeOfDay: payload.timeOfDay,
        createdAt: new Date().toISOString(),
    };
    storage_1.bookingsDb.push(booking);
    res.status(201).json(booking);
});
// Get all bookings
app.get('/bookings', (_req, res) => {
    res.json(storage_1.bookingsDb);
});
// Get single booking
app.get('/bookings/:id', (req, res) => {
    const booking = storage_1.bookingsDb.find((b) => b.id === req.params.id);
    if (!booking)
        return res.status(404).json({ error: 'Booking not found' });
    res.json(booking);
});
const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;
app.listen(PORT, () => console.log(`Mock API running on port ${PORT}`));
