// Initialize data from LocalStorage or empty array
let subscriptions = JSON.parse(localStorage.getItem('subScoutData')) || [];

const subGrid = document.getElementById('sub-grid');
const addBtn = document.getElementById('add-btn');

// Function to calculate days remaining
function getDaysUntil(dateString) {
    const today = new Date();
    const renewalDate = new Date(dateString);
    const diffTime = renewalDate - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

function updateUI() {
    subGrid.innerHTML = '';
    let monthlyTotal = 0;

    subscriptions.forEach((sub, index) => {
        monthlyTotal += parseFloat(sub.amount);
        const daysLeft = getDaysUntil(sub.date);
        const isUrgent = daysLeft >= 0 && daysLeft <= 5;

        const card = document.createElement('div');
        card.className = `sub-card glass ${isUrgent ? 'urgent-border' : ''}`;
        card.innerHTML = `
            ${isUrgent ? '<span class="urgent-tag">RENEWING SOON</span>' : ''}
            <h3>${sub.name}</h3>
            <p class="price">₹${sub.amount} / mo</p>
            <p class="date-info">Next Renewal: ${sub.date} (${daysLeft} days left)</p>
            <button onclick="deleteSub(${index})" style="margin-top:10px; background:transparent; border:none; color:#ff4b2b; padding:0; font-size:0.8rem;">Remove</button>
        `;
        subGrid.appendChild(card);
    });

    document.getElementById('total-monthly').innerText = `₹${monthlyTotal}`;
    document.getElementById('total-annual').innerText = `₹${monthlyTotal * 12}`;
    localStorage.setItem('subScoutData', JSON.stringify(subscriptions));
}

addBtn.addEventListener('click', () => {
    const name = document.getElementById('name').value;
    const amount = document.getElementById('amount').value;
    const date = document.getElementById('date').value;

    if (name && amount && date) {
        subscriptions.push({ name, amount, date });
        updateUI();
        // Clear inputs
        document.getElementById('name').value = '';
        document.getElementById('amount').value = '';
        document.getElementById('date').value = '';
    } else {
        alert("Please fill in all fields!");
    }
});

function deleteSub(index) {
    subscriptions.splice(index, 1);
    updateUI();
}

// Initial render
updateUI();