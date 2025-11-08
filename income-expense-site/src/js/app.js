const incomeEntries = [];
const expenseEntries = [];

document.getElementById('addEntry').addEventListener('click', function() {
    const type = document.querySelector('input[name="type"]:checked').value;
    const description = document.getElementById('description').value;
    const amount = parseFloat(document.getElementById('amount').value);

    if (type === 'income') {
        incomeEntries.push({ description, amount });
    } else {
        expenseEntries.push({ description, amount, isFixed: document.getElementById('isFixed').checked });
    }

    updateTable();
    updateTotals();
    clearInputs();
});

function updateTable() {
    const tableBody = document.getElementById('entriesTableBody');
    tableBody.innerHTML = '';

    [...incomeEntries, ...expenseEntries].forEach(entry => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${entry.description}</td>
            <td class="${entry.isFixed ? 'fixed-cost' : 'leisure-expense'}">${entry.amount.toFixed(2)}</td>
        `;
        tableBody.appendChild(row);
    });
}

function updateTotals() {
    const totalIncome = incomeEntries.reduce((sum, entry) => sum + entry.amount, 0);
    const totalExpenses = expenseEntries.reduce((sum, entry) => sum + entry.amount, 0);
    const remainingBalance = totalIncome - totalExpenses;

    document.getElementById('totalIncome').innerText = totalIncome.toFixed(2);
    document.getElementById('totalExpenses').innerText = totalExpenses.toFixed(2);
    document.getElementById('remainingBalance').innerText = remainingBalance.toFixed(2);
}

function clearInputs() {
    document.getElementById('description').value = '';
    document.getElementById('amount').value = '';
    document.getElementById('isFixed').checked = false;
}