const form = document.getElementById('login-form');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const errorMsg = document.getElementById('error-msg');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (!username || !password) {
        errorMsg.textContent = 'Please fill the fields';
        return;
    }

    if (username === 'Ivan' && password === 'ivan1234') {
        window.location.href = 'dashboard.html';
    } else {
        errorMsg.textContent = 'Invalid username or password';
    }
});
