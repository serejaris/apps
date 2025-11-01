const express = require('express');
const router = express.Router();
const {
  getAllTransactions,
  addTransaction,
  deleteTransaction,
  getStatistics
} = require('./database');

router.get('/transactions', (req, res) => {
  getAllTransactions((err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

router.post('/transactions', (req, res) => {
  const { type, amount, category, date, description } = req.body;

  if (!type || !amount || !category || !date) {
    res.status(400).json({ error: 'Необходимо заполнить все обязательные поля' });
    return;
  }

  if (type !== 'income' && type !== 'expense') {
    res.status(400).json({ error: 'Тип должен быть income или expense' });
    return;
  }

  addTransaction({ type, amount, category, date, description }, (err, transaction) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.status(201).json(transaction);
  });
});

router.delete('/transactions/:id', (req, res) => {
  const id = parseInt(req.params.id);

  deleteTransaction(id, (err) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: 'Транзакция удалена' });
  });
});

router.get('/statistics', (req, res) => {
  getStatistics((err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

module.exports = router;

