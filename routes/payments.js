const express = require('express');
const router = express.Router();
const pool = require('../db');

router.post('/', async (req, res) => {
  const { PaymentNumber, RecordNumber, AmountPaid, PaymentDate, ReceivedBy } = req.body;
  await pool.query('INSERT INTO Payment (PaymentNumber, RecordNumber, AmountPaid, PaymentDate, ReceivedBy) VALUES (?, ?, ?, ?, ?)', [PaymentNumber, RecordNumber, AmountPaid, PaymentDate, ReceivedBy]);
  res.json({ ok: true });
});

router.get('/', async (req, res) => {
  const [rows] = await pool.query(`SELECT p.PaymentNumber, p.PaymentDate, p.AmountPaid, p.ReceivedBy, r.RecordNumber, c.PlateNumber, s.ServiceName
    FROM Payment p
    LEFT JOIN ServiceRecord r ON p.RecordNumber = r.RecordNumber
    LEFT JOIN Car c ON r.PlateNumber = c.PlateNumber
    LEFT JOIN Services s ON r.ServiceCode = s.ServiceCode`);
  res.json(rows);
});

router.put('/:number', async (req, res) => {
  const number = req.params.number;
  const { RecordNumber, AmountPaid, PaymentDate, ReceivedBy } = req.body;
  await pool.query('UPDATE Payment SET RecordNumber = ?, AmountPaid = ?, PaymentDate = ?, ReceivedBy = ? WHERE PaymentNumber = ?', [RecordNumber, AmountPaid, PaymentDate, ReceivedBy, number]);
  res.json({ ok: true });
});

router.delete('/:number', async (req, res) => {
  const number = req.params.number;
  await pool.query('DELETE FROM Payment WHERE PaymentNumber = ?', [number]);
  res.json({ ok: true });
});

// daily report endpoint
router.get('/reports/daily', async (req, res) => {
  const date = req.query.date; // YYYY-MM-DD
  const [rows] = await pool.query(`SELECT p.PaymentNumber, p.PaymentDate, p.AmountPaid, p.ReceivedBy, r.RecordNumber, c.PlateNumber, s.ServiceName
    FROM Payment p
    LEFT JOIN ServiceRecord r ON p.RecordNumber = r.RecordNumber
    LEFT JOIN Car c ON r.PlateNumber = c.PlateNumber
    LEFT JOIN Services s ON r.ServiceCode = s.ServiceCode
    WHERE DATE(p.PaymentDate) = ?`, [date]);
  res.json(rows);
});

// monthly report endpoint
router.get('/reports/monthly', async (req, res) => {
  const month = req.query.month; // YYYY-MM
  const [rows] = await pool.query(`SELECT p.PaymentNumber, p.PaymentDate, p.AmountPaid, p.ReceivedBy, r.RecordNumber, c.PlateNumber, s.ServiceName
    FROM Payment p
    LEFT JOIN ServiceRecord r ON p.RecordNumber = r.RecordNumber
    LEFT JOIN Car c ON r.PlateNumber = c.PlateNumber
    LEFT JOIN Services s ON r.ServiceCode = s.ServiceCode
    WHERE DATE_FORMAT(p.PaymentDate, '%Y-%m') = ?`, [month]);
  res.json(rows);
});

// summary report endpoint
router.get('/reports/summary', async (req, res) => {
  const [paymentResult] = await pool.query('SELECT COUNT(*) as totalPayments, SUM(AmountPaid) as totalAmount FROM Payment');
  const [serviceResult] = await pool.query('SELECT COUNT(*) as totalServices FROM Services');
  const [carResult] = await pool.query('SELECT COUNT(*) as totalCars FROM Car');
  
  res.json({
    totalPayments: paymentResult[0].totalPayments,
    totalAmount: paymentResult[0].totalAmount,
    totalServices: serviceResult[0].totalServices,
    totalCars: carResult[0].totalCars
  });
});

module.exports = router;
