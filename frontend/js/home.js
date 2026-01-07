// Home page functionality
document.addEventListener('DOMContentLoaded', async () => {
  await loadFeaturedVideos();
  await loadLatestBlogs();
});

// Load featured videos (latest 3)
async function loadFeaturedVideos() {
  try {
    const videos = await videoAPI.getAll();
    const featuredVideos = videos.slice(0, 3);
    const container = document.getElementById('featured-videos');

    if (featuredVideos.length === 0) {
      container.innerHTML = '<p>No videos available yet. Check back soon!</p>';
      return;
    }

    container.innerHTML = featuredVideos.map(video => {
      const embedUrl = getFacebookEmbedUrl(video.facebookVideoUrl);
      const isShareLink = video.facebookVideoUrl.includes('/share/');
      
      // Always try to embed first - only show placeholder for share links
      if (isShareLink) {
        return `
        <div class="video-card">
          <div style="width: 100%; height: 315px; background: linear-gradient(135deg, var(--primary-green), var(--secondary-green)); display: flex; flex-direction: column; align-items: center; justify-content: center; color: white; border-radius: 8px 8px 0 0;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">▶️</div>
            <h3 style="margin-bottom: 1rem; font-size: 1.5rem;">${escapeHtml(video.title)}</h3>
            <p style="margin-bottom: 1.5rem; opacity: 0.9; text-align: center; padding: 0 1rem;">${escapeHtml(video.description)}</p>
            <a href="${escapeHtml(video.facebookVideoUrl)}" target="_blank" class="btn" style="background: white; color: var(--primary-green); text-decoration: none;">
              Watch on Facebook →
            </a>
          </div>
          <div class="video-info">
            <span class="category-badge">${escapeHtml(video.category)}</span>
          </div>
        </div>
        `;
      }
      
      return `
      <div class="video-card">
        <iframe
          class="video-embed"
          src="${embedUrl}"
          width="100%"
          height="315"
          style="border:none;overflow:hidden"
          scrolling="no"
          frameborder="0"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowfullscreen="true"
          loading="lazy">
        </iframe>
        <div class="video-info">
          <h3>${escapeHtml(video.title)}</h3>
          <p>${escapeHtml(video.description)}</p>
          <span class="category-badge">${escapeHtml(video.category)}</span>
          <p style="margin-top: 0.5rem; font-size: 0.85rem; color: #666;">
            <a href="${escapeHtml(video.facebookVideoUrl)}" target="_blank" style="color: var(--primary-green);">Watch on Facebook</a>
          </p>
        </div>
      </div>
      `;
    }).join('');
  } catch (error) {
    console.error('Error loading featured videos:', error);
    document.getElementById('featured-videos').innerHTML = 
      '<p class="error-message">Error loading videos. Please try again later.</p>';
  }
}

// Load latest blogs (latest 3)
async function loadLatestBlogs() {
  try {
    const blogs = await blogAPI.getAll();
    const latestBlogs = blogs.slice(0, 3);
    const container = document.getElementById('latest-blogs');

    if (latestBlogs.length === 0) {
      container.innerHTML = '<p>No blog posts available yet. Check back soon!</p>';
      return;
    }

    container.innerHTML = latestBlogs.map(blog => `
      <div class="blog-card">
        ${blog.image ? `<img src="${escapeHtml(blog.image)}" alt="${escapeHtml(blog.title)}" class="blog-image">` : ''}
        <div class="blog-content">
          <h3>${escapeHtml(blog.title)}</h3>
          <p>${escapeHtml(blog.content.substring(0, 150))}...</p>
          <span class="blog-date">${formatDate(blog.createdAt)}</span>
        </div>
      </div>
    `).join('');
  } catch (error) {
    console.error('Error loading latest blogs:', error);
    document.getElementById('latest-blogs').innerHTML = 
      '<p class="error-message">Error loading blogs. Please try again later.</p>';
  }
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

