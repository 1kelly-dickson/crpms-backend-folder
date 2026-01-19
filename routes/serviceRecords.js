const express = require('express');
const router = express.Router();
const pool = require('../db');

// Create record
router.post('/', async (req, res) => {
  const { RecordNumber, PlateNumber, ServiceCode, ServiceDate } = req.body;
  await pool.query('INSERT INTO ServiceRecord (RecordNumber, PlateNumber, ServiceCode, ServiceDate) VALUES (?, ?, ?, ?)', [RecordNumber, PlateNumber, ServiceCode, ServiceDate]);
  res.json({ ok: true });
});

// Retrieve all
router.get('/', async (req, res) => {
  const [rows] = await pool.query(`SELECT r.RecordNumber, r.ServiceDate, r.PlateNumber, s.ServiceName, s.ServicePrice
    FROM ServiceRecord r
    LEFT JOIN Services s ON r.ServiceCode = s.ServiceCode`);
  res.json(rows);
});

// Retrieve one
router.get('/:id', async (req, res) => {
  const id = req.params.id;
  const [rows] = await pool.query('SELECT * FROM ServiceRecord WHERE RecordNumber = ?', [id]);
  res.json(rows[0]);
});

// Update (only allowed for ServiceRecord)
router.put('/:id', async (req, res) => {
  const id = req.params.id;
  const { ServiceDate, ServiceCode, PlateNumber } = req.body;
  await pool.query('UPDATE ServiceRecord SET ServiceDate = ?, ServiceCode = ?, PlateNumber = ? WHERE RecordNumber = ?', [ServiceDate, ServiceCode, PlateNumber, id]);
  res.json({ ok: true });
});

// Delete (only allowed for ServiceRecord)
router.delete('/:id', async (req, res) => {
  const id = req.params.id;
  await pool.query('DELETE FROM ServiceRecord WHERE RecordNumber = ?', [id]);
  res.json({ ok: true });
});

module.exports = router;
