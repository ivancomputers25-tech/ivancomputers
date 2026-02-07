document.getElementById('sales-form').addEventListener('submit', function(event) {
    event.preventDefault();
    var date = document.getElementById('date').value;
    var activity = document.getElementById('activity').value;
    var amount = document.getElementById('amount').value;
    var paymentMethod = document.getElementById('payment-method').value;

    var salesData = {
        date: date,
        activity: activity,
        amount: amount,
        paymentMethod: paymentMethod
    };

    if (localStorage.getItem('sales') === null) {
        var salesArray = [];
        salesArray.push(salesData);
        localStorage.setItem('sales', JSON.stringify(salesArray));
    } else {
        var salesArray = JSON.parse(localStorage.getItem('sales'));
        salesArray.push(salesData);
        localStorage.setItem('sales', JSON.stringify(salesArray));
    }

    alert('Sales data saved successfully!');
    document.getElementById('sales-form').reset();
});


const linkDisplay = document.getElementById('sidebar');
document.getElementById('link').addEventListener('click',function() {
  linkDisplay.style.display='block';
  reset();
});
const logoutBtn = document.getElementById('logout-btn');
const logoutModal = document.getElementById('logout-modal');
const yesBtn = document.getElementById('yes-btn');
const cancelBtn = document.getElementById('cancel-btn');

logoutBtn.addEventListener('click', () => {
    logoutModal.style.display = 'block';
});

yesBtn.addEventListener('click', () => {
    // Log out the user (for demo, just redirect to login page)
    window.location.href = 'file:///C:/Users/IT%20TECH%202025/Desktop/WEBSITES/IT%20DATA%20MONITOR%20SYSTEM/index.html';
});

cancelBtn.addEventListener('click', () => {
    logoutModal.style.display = 'none';
});

