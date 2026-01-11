const transactions = [
    { id: 1, type: 'inkomend', datum: '2024-11-01', bedrag: 150.00 },
    { id: 2, type: 'uitgaand', datum: '2024-11-03', bedrag: -50.00 },
    { id: 3, type: 'inkomend', datum: '2024-11-05', bedrag: 200.00 },
    { id: 4, type: 'uitgaand', datum: '2024-11-10', bedrag: -30.00 }
];

const list = document.getElementById('transactionList');
const filterType = document.getElementById('filterType');
const sortDate = document.getElementById('sortDate');

function renderTransactions() {
    let filtered = [...transactions];

    // Filter op type
    if (filterType.value !== 'alle') {
        filtered = filtered.filter(t => t.type === filterType.value);
    }

    // Sorteren op datum
    filtered.sort((a, b) => {
        return sortDate.value === 'nieuwste'
            ? new Date(b.datum) - new Date(a.datum)
            : new Date(a.datum) - new Date(b.datum);
    });

    
    list.innerHTML = filtered.map(t => `
        <div class="transaction ${t.type}">
            <div>
                <strong>${t.type === 'inkomend' ? ' Inkomend' : ' Uitgaand'}</strong>
                <p>${t.datum}</p>
            </div>
            <span class="amount">${t.bedrag.toFixed(2)} €</span>
        </div>
    `).join('');
}

filterType.addEventListener('change', renderTransactions);
sortDate.addEventListener('change', renderTransactions);


renderTransactions();
