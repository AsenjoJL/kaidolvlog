// Blogs page functionality
document.addEventListener('DOMContentLoaded', async () => {
  await loadBlogs();
});

// Load all blogs
async function loadBlogs() {
  try {
    const blogs = await blogAPI.getAll();
    displayBlogs(blogs);
  } catch (error) {
    console.error('Error loading blogs:', error);
    document.getElementById('blogs-container').innerHTML = 
      '<p class="error-message">Error loading blogs. Please try again later.</p>';
  }
}

// Display blogs in grid
function displayBlogs(blogs) {
  const container = document.getElementById('blogs-container');

  if (blogs.length === 0) {
    container.innerHTML = '<p>No blog posts available yet. Check back soon!</p>';
    return;
  }

  container.innerHTML = blogs.map(blog => `
    <div class="blog-card">
      ${blog.image ? `<img src="${escapeHtml(blog.image)}" alt="${escapeHtml(blog.title)}" class="blog-image">` : ''}
      <div class="blog-content">
        <h3>${escapeHtml(blog.title)}</h3>
        <p>${escapeHtml(blog.content.substring(0, 200))}${blog.content.length > 200 ? '...' : ''}</p>
        <span class="blog-date">${formatDate(blog.createdAt)}</span>
      </div>
    </div>
  `).join('');
}

// Utility functions
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

