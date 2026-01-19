require('dotenv').config();
const express = require('express');
const session = require('express-session');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 5000;

const servicesRouter = require('./routes/services');
const carsRouter = require('./routes/cars');
const recordsRouter = require('./routes/serviceRecords');
const paymentsRouter = require('./routes/payments');
const authRouter = require('./routes/auth');

app.use(express.json());
app.use(cors({ origin: 'https://crpms-frontend-folder.onrender.com', credentials: true }));
app.use(session({
  secret: process.env.SESSION_SECRET || 'secret',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false }
}));

app.use('/auth', authRouter);
app.use('/api/services', servicesRouter);
app.use('/api/cars', carsRouter);
app.use('/api/records', recordsRouter);
app.use('/api/payments', paymentsRouter);

app.get('/', (req, res) => res.json({ ok: true }));

app.listen(port, () => console.log(`CRPMS backend running on ${port}`));
