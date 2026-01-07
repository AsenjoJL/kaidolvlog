// Admin login functionality
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('login-form');
  const messageDiv = document.getElementById('login-message');

  // Check if already logged in
  checkAuth();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    messageDiv.innerHTML = '<div class="loading">Logging in...</div>';

    try {
      const response = await authAPI.login(username, password);
      setAuthToken(response.token);
      messageDiv.innerHTML = '<div class="success-message">Login successful! Redirecting...</div>';
      
      // Redirect to dashboard
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 1000);
    } catch (error) {
      messageDiv.innerHTML = `<div class="error-message">${error.message || 'Login failed. Please check your credentials.'}</div>`;
    }
  });
});

// Check if user is already authenticated
async function checkAuth() {
  const token = getAuthToken();
  if (!token) return;

  try {
    await authAPI.verify();
    // Already logged in, redirect to dashboard
    window.location.href = 'dashboard.html';
  } catch (error) {
    // Token invalid, remove it
    removeAuthToken();
  }
}

