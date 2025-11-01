const API_URL = '/api';

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('transactionForm');
    const dateInput = document.getElementById('date');
    
    dateInput.valueAsDate = new Date();
    
    form.addEventListener('submit', handleSubmit);
    loadTransactions();
});

function handleSubmit(e) {
    e.preventDefault();
    
    const transaction = {
        type: document.getElementById('type').value,
        amount: parseFloat(document.getElementById('amount').value),
        category: document.getElementById('category').value,
        date: document.getElementById('date').value,
        description: document.getElementById('description').value
    };
    
    fetch(`${API_URL}/transactions`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(transaction)
    })
    .then(response => response.json())
    .then(data => {
        if (data.error) {
            alert('Ошибка: ' + data.error);
        } else {
            document.getElementById('transactionForm').reset();
            document.getElementById('date').valueAsDate = new Date();
            loadTransactions();
        }
    })
    .catch(error => {
        console.error('Ошибка:', error);
        alert('Произошла ошибка при добавлении транзакции');
    });
}

function loadTransactions() {
    fetch(`${API_URL}/transactions`)
        .then(response => response.json())
        .then(transactions => {
            displayTransactions(transactions);
        })
        .catch(error => {
            console.error('Ошибка:', error);
        });
}

function displayTransactions(transactions) {
    const list = document.getElementById('transactionsList');
    
    if (transactions.length === 0) {
        list.innerHTML = '<p class="empty">Транзакций пока нет</p>';
        return;
    }
    
    list.innerHTML = transactions.map(transaction => `
        <div class="transaction-item ${transaction.type}">
            <div class="transaction-info">
                <span class="transaction-type">${transaction.type === 'income' ? 'Доход' : 'Расход'}</span>
                <span class="transaction-amount">${transaction.amount.toFixed(2)} ₽</span>
                <span class="transaction-category">${transaction.category}</span>
                <span class="transaction-date">${formatDate(transaction.date)}</span>
                ${transaction.description ? `<span class="transaction-description">${transaction.description}</span>` : ''}
            </div>
            <button class="btn btn-danger" onclick="deleteTransaction(${transaction.id})">Удалить</button>
        </div>
    `).join('');
}

function deleteTransaction(id) {
    if (!confirm('Вы уверены, что хотите удалить эту транзакцию?')) {
        return;
    }
    
    fetch(`${API_URL}/transactions/${id}`, {
        method: 'DELETE'
    })
    .then(response => response.json())
    .then(data => {
        loadTransactions();
    })
    .catch(error => {
        console.error('Ошибка:', error);
        alert('Произошла ошибка при удалении транзакции');
    });
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU');
}

