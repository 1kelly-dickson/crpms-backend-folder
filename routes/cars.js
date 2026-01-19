const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM Car');
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { PlateNumber, type, Model, ManufacturingYear, DriverPhone, MechanicName } = req.body;
  await pool.query('INSERT INTO Car (PlateNumber, type, Model, ManufacturingYear, DriverPhone, MechanicName) VALUES (?, ?, ?, ?, ?, ?)', [PlateNumber, type, Model, ManufacturingYear, DriverPhone, MechanicName]);
  res.json({ ok: true });
});

router.put('/:plate', async (req, res) => {
  const plate = req.params.plate;
  const { type, Model, ManufacturingYear, DriverPhone, MechanicName } = req.body;
  await pool.query('UPDATE Car SET type = ?, Model = ?, ManufacturingYear = ?, DriverPhone = ?, MechanicName = ? WHERE PlateNumber = ?', [type, Model, ManufacturingYear, DriverPhone, MechanicName, plate]);
  res.json({ ok: true });
});

router.delete('/:plate', async (req, res) => {
  const plate = req.params.plate;
  await pool.query('DELETE FROM Car WHERE PlateNumber = ?', [plate]);
  res.json({ ok: true });
});

module.exports = router;
