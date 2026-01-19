const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM Services');
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { ServiceCode, ServiceName, ServicePrice } = req.body;
  await pool.query('INSERT INTO Services (ServiceCode, ServiceName, ServicePrice) VALUES (?, ?, ?)', [ServiceCode, ServiceName, ServicePrice]);
  res.json({ ok: true });
});

router.put('/:code', async (req, res) => {
  const code = req.params.code;
  const { ServiceName, ServicePrice } = req.body;
  await pool.query('UPDATE Services SET ServiceName = ?, ServicePrice = ? WHERE ServiceCode = ?', [ServiceName, ServicePrice, code]);
  res.json({ ok: true });
});

router.delete('/:code', async (req, res) => {
  const code = req.params.code;
  await pool.query('DELETE FROM Services WHERE ServiceCode = ?', [code]);
  res.json({ ok: true });
});

module.exports = router;
