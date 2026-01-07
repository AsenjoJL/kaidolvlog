// API Configuration and Helper Functions
const API_BASE_URL = 'http://localhost:3000/api';

// Get auth token from localStorage
function getAuthToken() {
  return localStorage.getItem('authToken');
}

// Set auth token in localStorage
function setAuthToken(token) {
  localStorage.setItem('authToken', token);
}

// Remove auth token from localStorage
function removeAuthToken() {
  localStorage.removeItem('authToken');
}

// Make API request with authentication
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getAuthToken();

  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers
    }
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Request failed');
    }

    return data;
  } catch (error) {
    throw error;
  }
}

// Video API functions
const videoAPI = {
  getAll: (category = '') => {
    const url = category ? `/videos?category=${category}` : '/videos';
    return apiRequest(url);
  },
  getById: (id) => apiRequest(`/videos/${id}`),
  create: (videoData) => apiRequest('/videos', {
    method: 'POST',
    body: JSON.stringify(videoData)
  }),
  update: (id, videoData) => apiRequest(`/videos/${id}`, {
    method: 'PUT',
    body: JSON.stringify(videoData)
  }),
  delete: (id) => apiRequest(`/videos/${id}`, {
    method: 'DELETE'
  })
};

// Blog API functions
const blogAPI = {
  getAll: () => apiRequest('/blogs'),
  getById: (id) => apiRequest(`/blogs/${id}`),
  create: (blogData) => apiRequest('/blogs', {
    method: 'POST',
    body: JSON.stringify(blogData)
  }),
  update: (id, blogData) => apiRequest(`/blogs/${id}`, {
    method: 'PUT',
    body: JSON.stringify(blogData)
  }),
  delete: (id) => apiRequest(`/blogs/${id}`, {
    method: 'DELETE'
  })
};

// Auth API functions
const authAPI = {
  login: (username, password) => apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password })
  }),
  verify: () => apiRequest('/auth/verify')
};

// Helper function to convert Facebook URL to embed URL
function getFacebookEmbedUrl(facebookUrl) {
  // Clean and normalize the Facebook URL
  let cleanUrl = facebookUrl.trim();
  
  // Remove any trailing slashes
  cleanUrl = cleanUrl.replace(/\/$/, '');
  
  // Convert web.facebook.com to www.facebook.com
  cleanUrl = cleanUrl.replace(/web\.facebook\.com/g, 'www.facebook.com');
  
  // Handle Facebook Reel URLs (https://www.facebook.com/reel/VIDEO_ID or web.facebook.com/reel/VIDEO_ID)
  if (cleanUrl.includes('/reel/')) {
    const reelMatch = cleanUrl.match(/\/reel\/(\d+)/);
    if (reelMatch && reelMatch[1]) {
      const reelId = reelMatch[1];
      // Convert reel URL to watch format - this should work for embedding
      cleanUrl = `https://www.facebook.com/watch/?v=${reelId}`;
    }
  }
  
  // Check if it's a share link (these don't work for embedding)
  if (cleanUrl.includes('/share/')) {
    console.warn('Facebook share links cannot be embedded. Please use the direct video URL instead.');
    // Try to extract video ID anyway, but it likely won't work
    if (cleanUrl.includes('/share/v/')) {
      const shareMatch = cleanUrl.match(/\/share\/v\/([^\/]+)/);
      if (shareMatch && shareMatch[1]) {
        const videoId = shareMatch[1];
        cleanUrl = `https://www.facebook.com/watch/?v=${videoId}`;
      }
    } else if (cleanUrl.includes('/share/r/')) {
      // Share links with /r/ are reels, these also don't embed well
      console.warn('Facebook reel share links cannot be embedded. Please use the direct video URL.');
    }
  }
  
  // Handle fb.watch short links
  if (cleanUrl.includes('fb.watch/')) {
    const watchMatch = cleanUrl.match(/fb\.watch\/([^\/\?]+)/);
    if (watchMatch && watchMatch[1]) {
      const videoId = watchMatch[1];
      cleanUrl = `https://www.facebook.com/watch/?v=${videoId}`;
    }
  }
  
  // Handle different Facebook URL formats
  // Format 1: https://www.facebook.com/watch/?v=VIDEO_ID
  // Format 2: https://www.facebook.com/PAGE_NAME/videos/VIDEO_ID
  // Format 3: https://www.facebook.com/PAGE_NAME/videos/VIDEO_ID/
  
  // If it's already a full URL, use it as is
  if (cleanUrl.startsWith('http://') || cleanUrl.startsWith('https://')) {
    // Facebook video embed format with additional parameters
    return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(cleanUrl)}&show_text=false&width=100%`;
  }
  
  // If it's just a video ID or partial URL, construct the full URL
  return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent('https://www.facebook.com/' + cleanUrl)}&show_text=false&width=100%`;
}

