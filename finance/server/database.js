const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'finance.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Ошибка подключения к базе данных:', err.message);
  } else {
    console.log('Подключение к базе данных SQLite установлено');
    createTables();
  }
});

function createTables() {
  db.run(`
    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL CHECK(type IN ('income', 'expense')),
      amount REAL NOT NULL,
      category TEXT NOT NULL,
      date TEXT NOT NULL,
      description TEXT
    )
  `, (err) => {
    if (err) {
      console.error('Ошибка создания таблицы:', err.message);
    } else {
      console.log('Таблица transactions создана или уже существует');
    }
  });
}

function getAllTransactions(callback) {
  db.all('SELECT * FROM transactions ORDER BY date DESC', callback);
}

function addTransaction(transaction, callback) {
  const { type, amount, category, date, description } = transaction;
  db.run(
    'INSERT INTO transactions (type, amount, category, date, description) VALUES (?, ?, ?, ?, ?)',
    [type, amount, category, date, description || null],
    function(err) {
      if (err) {
        callback(err, null);
      } else {
        callback(null, { id: this.lastID, ...transaction });
      }
    }
  );
}

function deleteTransaction(id, callback) {
  db.run('DELETE FROM transactions WHERE id = ?', [id], callback);
}

function getStatistics(callback) {
  db.all(`
    SELECT 
      category,
      SUM(amount) as total
    FROM transactions
    WHERE type = 'expense'
    GROUP BY category
    ORDER BY total DESC
  `, callback);
}

module.exports = {
  db,
  getAllTransactions,
  addTransaction,
  deleteTransaction,
  getStatistics
};

