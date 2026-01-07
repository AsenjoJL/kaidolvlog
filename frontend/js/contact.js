// Contact page functionality
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const messageDiv = document.getElementById('form-message');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      subject: document.getElementById('subject').value,
      message: document.getElementById('message').value
    };

    // Display success message (in a real app, this would send to backend)
    messageDiv.innerHTML = `
      <div class="success-message">
        Thank you, ${escapeHtml(formData.name)}! Your message has been received. 
        I'll get back to you soon at ${escapeHtml(formData.email)}.
      </div>
    `;

    // Reset form
    form.reset();

    // Clear message after 5 seconds
    setTimeout(() => {
      messageDiv.innerHTML = '';
    }, 5000);
  });
});

// Utility function
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

