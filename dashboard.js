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


// Retrieve finance and sales data from local storage
var financeData = JSON.parse(localStorage.getItem('finance'));
var salesData = JSON.parse(localStorage.getItem('sales'));

// Retrieve finance and sales data from local storage
var financeData = JSON.parse(localStorage.getItem('finance'));
var salesData = JSON.parse(localStorage.getItem('sales'));

// Function to generate charts for a given year
function generateCharts(year) {
    // Filter finance and sales data for the given year
    var financeForYear = financeData ? financeData.filter(finance => new Date(finance.dateIssue).getFullYear() === year) : [];
    var salesForYear = salesData ? salesData.filter(sale => new Date(sale.date).getFullYear() === year) : [];

    // Calculate total sales and finance for each month
    var salesDataForYear = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    var financeDataForYear = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

    salesForYear.forEach(sale => {
        var month = new Date(sale.date).getMonth();
        salesDataForYear[month] += parseFloat(sale.amount);
    });

    financeForYear.forEach(finance => {
        var month = new Date(finance.dateIssue).getMonth();
        financeDataForYear[month] += parseFloat(finance.amountSigned);
    });

    // Generate charts
    var salesChart = document.getElementById('sales-chart').getContext('2d');
    var financeChart = document.getElementById('finance-chart').getContext('2d');

    new Chart(salesChart, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Sales bar chart',
                data: salesDataForYear,
                backgroundColor: 'rgba(255, 99, 132, 0.2)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 1
            }]
        },
        options: {
            title: {
                display: true,
                text: 'Sales Chart for ' + year
            },
            scales: {
                yAxes: [{
                    ticks: {
                        beginAtZero: true
                    }
                }]
            }
        }
    });

    new Chart(financeChart, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Finance bar chart',
                data: financeDataForYear,
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            }]
        },
        options: {
            title: {
                display: true,
                text: 'Finance Chart for ' + year
            },
            scales: {
                yAxes: [{
                    ticks: {
                        beginAtZero: true
                    }
                }]
            }
        }
    });
}

// Get current month and year
var currentMonth = new Date().getMonth();
var currentYear = new Date().getFullYear();

// Filter finance and sales data for current month
var financeForMonth = financeData ? financeData.filter(finance => new Date(finance.dateIssue).getMonth() === currentMonth && new Date(finance.dateIssue).getFullYear() === currentYear) : [];
var salesForMonth = salesData ? salesData.filter(sale => new Date(sale.date).getMonth() === currentMonth && new Date(sale.date).getFullYear() === currentYear) : [];

// Calculate total sales and finance for current month
var totalSales = salesForMonth.reduce((acc, sale) => acc + parseFloat(sale.amount), 0);
var totalFinance = financeForMonth.reduce((acc, finance) => acc + parseFloat(finance.amountSigned), 0);
var profit = totalSales - totalFinance;

// Display total sales and finance on dashboard
document.getElementById('total-sales').innerHTML = totalSales;
document.getElementById('total-finance').innerHTML = totalFinance;
document.getElementById('profit').innerHTML = profit;

// Generate charts for current year
generateCharts(currentYear);

// Add event listener to search button
document.getElementById('search-btn').addEventListener('click', function() {
    var year = parseInt(document.getElementById('year-input').value)});

