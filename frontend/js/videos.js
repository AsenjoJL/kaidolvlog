// Videos page functionality
let allVideos = [];

document.addEventListener('DOMContentLoaded', async () => {
  await loadVideos();
  setupFilterButtons();
});

// Load all videos
async function loadVideos(category = '') {
  try {
    allVideos = await videoAPI.getAll(category);
    displayVideos(allVideos);
  } catch (error) {
    console.error('Error loading videos:', error);
    document.getElementById('videos-container').innerHTML = 
      '<p class="error-message">Error loading videos. Please try again later.</p>';
  }
}

// Display videos in grid
function displayVideos(videos) {
  const container = document.getElementById('videos-container');

  if (!container) {
    console.error('Videos container not found');
    return;
  }

  if (videos.length === 0) {
    container.innerHTML = '<p>No videos found in this category.</p>';
    return;
  }

  container.innerHTML = videos.map(video => {
    const embedUrl = getFacebookEmbedUrl(video.facebookVideoUrl);
    const isShareLink = video.facebookVideoUrl.includes('/share/');
    const isReelUrl = video.facebookVideoUrl.includes('/reel/');
    
    // Always try to embed first - even reels might work in some cases
    // Only show placeholder for share links
    if (isShareLink) {
      return `
      <div class="video-card" style="cursor: pointer;" onclick="window.open('${escapeHtml(video.facebookVideoUrl)}', '_blank')">
        <div style="width: 100%; height: 315px; background: linear-gradient(135deg, var(--primary-green), var(--secondary-green)); display: flex; flex-direction: column; align-items: center; justify-content: center; color: white; border-radius: 8px 8px 0 0; position: relative;">
          <div style="font-size: 5rem; margin-bottom: 1rem;">▶️</div>
          <h3 style="margin-bottom: 0.5rem; font-size: 1.4rem; text-align: center; padding: 0 1rem; font-weight: bold;">${escapeHtml(video.title)}</h3>
          <p style="margin-bottom: 1.5rem; opacity: 0.95; text-align: center; padding: 0 1rem; font-size: 1rem;">${escapeHtml(video.description)}</p>
          <div class="btn" style="background: white; color: var(--primary-green); padding: 0.8rem 2rem; border-radius: 5px; font-weight: 600;">
            Click to Watch on Facebook →
          </div>
        </div>
        <div class="video-info">
          <h3>${escapeHtml(video.title)}</h3>
          <p>${escapeHtml(video.description)}</p>
          <span class="category-badge">${escapeHtml(video.category)}</span>
        </div>
      </div>
      `;
    }
    
    // Try to embed - works for regular videos, may work for some reels
    return `
    <div class="video-card">
      <div style="position: relative; width: 100%; height: 315px; background: #000;">
        <iframe
          class="video-embed"
          src="${embedUrl}"
          width="100%"
          height="315"
          style="border:none;overflow:hidden; position: absolute; top: 0; left: 0;"
          scrolling="no"
          frameborder="0"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowfullscreen="true"
          loading="lazy"
          onload="this.parentElement.style.background='transparent'"
          onerror="this.parentElement.innerHTML='<div style=\\'width:100%;height:100%;background:linear-gradient(135deg,var(--primary-green),var(--secondary-green));display:flex;flex-direction:column;align-items:center;justify-content:center;color:white;padding:2rem;\\'><div style=\\'font-size:4rem;margin-bottom:1rem;\\'>▶️</div><h3 style=\\'margin-bottom:1rem;font-size:1.3rem;text-align:center;\\'>${escapeHtml(video.title)}</h3><p style=\\'margin-bottom:1.5rem;opacity:0.9;text-align:center;\\'>${escapeHtml(video.description)}</p><a href=\\'${escapeHtml(video.facebookVideoUrl)}\\' target=\\'_blank\\' class=\\'btn\\' style=\\'background:white;color:var(--primary-green);text-decoration:none;padding:0.8rem 2rem;border-radius:5px;\\'>Watch on Facebook →</a></div>'">
        </iframe>
      </div>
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
}

// Setup filter buttons
function setupFilterButtons() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Filter videos
      const category = btn.dataset.category;
      if (category) {
        loadVideos(category);
      } else {
        loadVideos();
      }
    });
  });
}

// Utility functions
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

