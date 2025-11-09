// Simple client-side login for demo only
document.getElementById('year').textContent = new Date().getFullYear();
const form = document.getElementById('loginForm');
const errorEl = document.getElementById('error');
form.addEventListener('submit', function(e){
  e.preventDefault();
  errorEl.textContent = '';
  const user = document.getElementById('username').value.trim();
  const pass = document.getElementById('password').value;
  // Demo credentials
  if(user === 'mraihannz' && pass === '12345'){
    // Redirect to portfolio page
    window.location.href = 'portfolio.html';
  } else {
    errorEl.textContent = 'Username atau password salah. (Hint: username mraihannz / password 12345)';
  }
});