const API_URL = '/api';

document.addEventListener('DOMContentLoaded', () => {
    loadStatistics();
});

window.loadStatistics = function() {
    fetch(`${API_URL}/statistics`)
        .then(response => response.json())
        .then(statistics => {
            displayStatistics(statistics);
        })
        .catch(error => {
            console.error('Ошибка:', error);
        });
}

function displayStatistics(statistics) {
    const list = document.getElementById('statisticsList');
    
    if (statistics.length === 0) {
        list.innerHTML = '<p class="empty">Расходов пока нет</p>';
        return;
    }
    
    const total = statistics.reduce((sum, item) => sum + item.total, 0);
    
    list.innerHTML = `
        <div class="statistics-summary">
            <h3>Общая сумма расходов: ${total.toFixed(2)} ₽</h3>
        </div>
        <div class="statistics-items">
            ${statistics.map(item => `
                <div class="statistics-item">
                    <div class="statistics-category">${item.category}</div>
                    <div class="statistics-amount">${item.total.toFixed(2)} ₽</div>
                    <div class="statistics-percentage">${((item.total / total) * 100).toFixed(1)}%</div>
                </div>
            `).join('')}
        </div>
    `;
}

