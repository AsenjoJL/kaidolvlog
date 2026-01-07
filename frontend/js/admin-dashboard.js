// Admin dashboard functionality
let currentEditingVideoId = null;
let currentEditingBlogId = null;

document.addEventListener('DOMContentLoaded', async () => {
  // Check authentication
  await checkAuth();
  
  // Setup tabs
  setupTabs();
  
  // Load data
  await loadVideos();
  await loadBlogs();
  
  // Setup forms
  setupVideoForm();
  setupBlogForm();
  
  // Setup logout
  document.getElementById('logout-btn').addEventListener('click', logout);
});

// Check authentication
async function checkAuth() {
  const token = getAuthToken();
  if (!token) {
    window.location.href = 'login.html';
    return;
  }

  try {
    const response = await authAPI.verify();
    document.getElementById('admin-username').textContent = `Welcome, ${response.user.username}`;
  } catch (error) {
    removeAuthToken();
    window.location.href = 'login.html';
  }
}

// Setup tabs
function setupTabs() {
  const tabButtons = document.querySelectorAll('[data-tab]');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabName = btn.dataset.tab;
      
      // Update active button
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Show/hide tab content
      document.getElementById('videos-tab').style.display = tabName === 'videos' ? 'block' : 'none';
      document.getElementById('blogs-tab').style.display = tabName === 'blogs' ? 'block' : 'none';
    });
  });
}

// Load videos for admin table
async function loadVideos() {
  try {
    const videos = await videoAPI.getAll();
    displayVideosTable(videos);
  } catch (error) {
    console.error('Error loading videos:', error);
    showMessage('videos-message', 'Error loading videos', 'error');
  }
}

// Display videos in table
function displayVideosTable(videos) {
  const tbody = document.getElementById('videos-table-body');
  
  if (videos.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4">No videos yet. Add your first video!</td></tr>';
    return;
  }

  tbody.innerHTML = videos.map(video => `
    <tr>
      <td>${escapeHtml(video.title)}</td>
      <td>${escapeHtml(video.category)}</td>
      <td>${formatDate(video.createdAt)}</td>
      <td>
        <div class="action-buttons">
          <button class="btn btn-small" onclick="editVideo('${video._id}')">Edit</button>
          <button class="btn btn-small btn-danger" onclick="deleteVideo('${video._id}')">Delete</button>
        </div>
      </td>
    </tr>
  `).join('');
}

// Load blogs for admin table
async function loadBlogs() {
  try {
    const blogs = await blogAPI.getAll();
    displayBlogsTable(blogs);
  } catch (error) {
    console.error('Error loading blogs:', error);
    showMessage('blogs-message', 'Error loading blogs', 'error');
  }
}

// Display blogs in table
function displayBlogsTable(blogs) {
  const tbody = document.getElementById('blogs-table-body');
  
  if (blogs.length === 0) {
    tbody.innerHTML = '<tr><td colspan="3">No blogs yet. Add your first blog!</td></tr>';
    return;
  }

  tbody.innerHTML = blogs.map(blog => `
    <tr>
      <td>${escapeHtml(blog.title)}</td>
      <td>${formatDate(blog.createdAt)}</td>
      <td>
        <div class="action-buttons">
          <button class="btn btn-small" onclick="editBlog('${blog._id}')">Edit</button>
          <button class="btn btn-small btn-danger" onclick="deleteBlog('${blog._id}')">Delete</button>
        </div>
      </td>
    </tr>
  `).join('');
}

// Video modal functions
function openVideoModal(videoId = null) {
  currentEditingVideoId = videoId;
  const modal = document.getElementById('video-modal');
  const form = document.getElementById('video-form');
  const title = document.getElementById('video-modal-title');
  
  if (videoId) {
    title.textContent = 'Edit Video';
    // Load video data
    loadVideoData(videoId);
  } else {
    title.textContent = 'Add New Video';
    form.reset();
    document.getElementById('video-id').value = '';
  }
  
  modal.style.display = 'block';
}

function closeVideoModal() {
  document.getElementById('video-modal').style.display = 'none';
  currentEditingVideoId = null;
  document.getElementById('video-form').reset();
}

async function loadVideoData(videoId) {
  try {
    const video = await videoAPI.getById(videoId);
    document.getElementById('video-id').value = video._id;
    document.getElementById('video-title').value = video.title;
    document.getElementById('video-description').value = video.description;
    document.getElementById('video-url').value = video.facebookVideoUrl;
    document.getElementById('video-category').value = video.category;
  } catch (error) {
    showMessage('videos-message', 'Error loading video', 'error');
  }
}

// Blog modal functions
function openBlogModal(blogId = null) {
  currentEditingBlogId = blogId;
  const modal = document.getElementById('blog-modal');
  const form = document.getElementById('blog-form');
  const title = document.getElementById('blog-modal-title');
  
  if (blogId) {
    title.textContent = 'Edit Blog';
    // Load blog data
    loadBlogData(blogId);
  } else {
    title.textContent = 'Add New Blog';
    form.reset();
    document.getElementById('blog-id').value = '';
    document.getElementById('blog-image-preview').style.display = 'none';
    document.getElementById('blog-upload-progress').style.display = 'none';
  }
  
  modal.style.display = 'block';
}

function closeBlogModal() {
  document.getElementById('blog-modal').style.display = 'none';
  currentEditingBlogId = null;
  document.getElementById('blog-form').reset();
  document.getElementById('blog-image-preview').style.display = 'none';
  document.getElementById('blog-upload-progress').style.display = 'none';
}

async function loadBlogData(blogId) {
  try {
    const blog = await blogAPI.getById(blogId);
    document.getElementById('blog-id').value = blog._id;
    document.getElementById('blog-title').value = blog.title;
    document.getElementById('blog-content').value = blog.content;
    document.getElementById('blog-image').value = blog.image || '';
    // Show preview if image exists
    if (blog.image) {
      previewBlogImage(blog.image);
    } else {
      document.getElementById('blog-image-preview').style.display = 'none';
    }
  } catch (error) {
    showMessage('blogs-message', 'Error loading blog', 'error');
  }
}

// Setup video form
function setupVideoForm() {
  const form = document.getElementById('video-form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const videoData = {
      title: document.getElementById('video-title').value,
      description: document.getElementById('video-description').value,
      facebookVideoUrl: document.getElementById('video-url').value,
      category: document.getElementById('video-category').value
    };

    try {
      if (currentEditingVideoId) {
        await videoAPI.update(currentEditingVideoId, videoData);
        showMessage('videos-message', 'Video updated successfully!', 'success');
      } else {
        await videoAPI.create(videoData);
        showMessage('videos-message', 'Video added successfully!', 'success');
      }
      
      closeVideoModal();
      await loadVideos();
    } catch (error) {
      showMessage('videos-message', error.message || 'Error saving video', 'error');
    }
  });
}

// Setup blog form
function setupBlogForm() {
  const form = document.getElementById('blog-form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const blogData = {
      title: document.getElementById('blog-title').value,
      content: document.getElementById('blog-content').value,
      image: document.getElementById('blog-image').value || ''
    };

    try {
      if (currentEditingBlogId) {
        await blogAPI.update(currentEditingBlogId, blogData);
        showMessage('blogs-message', 'Blog updated successfully!', 'success');
      } else {
        await blogAPI.create(blogData);
        showMessage('blogs-message', 'Blog added successfully!', 'success');
      }
      
      closeBlogModal();
      await loadBlogs();
    } catch (error) {
      showMessage('blogs-message', error.message || 'Error saving blog', 'error');
    }
  });
}

// Delete functions
async function deleteVideo(videoId) {
  if (!confirm('Are you sure you want to delete this video?')) return;

  try {
    await videoAPI.delete(videoId);
    showMessage('videos-message', 'Video deleted successfully!', 'success');
    await loadVideos();
  } catch (error) {
    showMessage('videos-message', error.message || 'Error deleting video', 'error');
  }
}

async function deleteBlog(blogId) {
  if (!confirm('Are you sure you want to delete this blog?')) return;

  try {
    await blogAPI.delete(blogId);
    showMessage('blogs-message', 'Blog deleted successfully!', 'success');
    await loadBlogs();
  } catch (error) {
    showMessage('blogs-message', error.message || 'Error deleting blog', 'error');
  }
}

// Edit functions (called from onclick in table)
function editVideo(videoId) {
  openVideoModal(videoId);
}

function editBlog(blogId) {
  openBlogModal(blogId);
}

// Handle image file upload
async function handleImageUpload(fileInput) {
  const file = fileInput.files[0];
  if (!file) return;

  // Validate file size (5MB)
  if (file.size > 5 * 1024 * 1024) {
    showMessage('blogs-message', 'Image file is too large. Maximum size is 5MB.', 'error');
    fileInput.value = '';
    return;
  }

  // Validate file type
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    showMessage('blogs-message', 'Invalid file type. Please upload JPG, PNG, GIF, or WebP image.', 'error');
    fileInput.value = '';
    return;
  }

  const formData = new FormData();
  formData.append('image', file);

  const progressDiv = document.getElementById('blog-upload-progress');
  progressDiv.style.display = 'block';

  try {
    const token = getAuthToken();
    const response = await fetch('http://localhost:3000/api/upload/image', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Upload failed');
    }

    // Set the uploaded image URL
    const imageUrl = `http://localhost:3000${data.url}`;
    document.getElementById('blog-image').value = imageUrl;
    
    // Show preview
    previewBlogImage(imageUrl);
    progressDiv.style.display = 'none';
    showMessage('blogs-message', 'Image uploaded successfully!', 'success');
    
  } catch (error) {
    progressDiv.style.display = 'none';
    showMessage('blogs-message', error.message || 'Error uploading image', 'error');
    fileInput.value = '';
  }
}

// Preview blog image
function previewBlogImage(imageUrl) {
  const previewDiv = document.getElementById('blog-image-preview');
  const previewImg = document.getElementById('blog-preview-img');
  
  if (imageUrl && imageUrl.trim() !== '') {
    previewImg.src = imageUrl;
    previewImg.onerror = function() {
      previewDiv.style.display = 'none';
      showMessage('blogs-message', 'Image URL is invalid or image cannot be loaded', 'error');
    };
    previewImg.onload = function() {
      previewDiv.style.display = 'block';
    };
  } else {
    previewDiv.style.display = 'none';
  }
}

// Clear blog image
function clearBlogImage() {
  document.getElementById('blog-image').value = '';
  document.getElementById('blog-image-file').value = '';
  document.getElementById('blog-image-preview').style.display = 'none';
}

// Logout
function logout() {
  removeAuthToken();
  window.location.href = 'login.html';
}

// Utility functions
function showMessage(elementId, message, type) {
  const element = document.getElementById(elementId);
  const className = type === 'success' ? 'success-message' : 'error-message';
  element.innerHTML = `<div class="${className}">${escapeHtml(message)}</div>`;
  setTimeout(() => {
    element.innerHTML = '';
  }, 5000);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

// Close modals when clicking outside
window.addEventListener('click', (e) => {
  const videoModal = document.getElementById('video-modal');
  const blogModal = document.getElementById('blog-modal');
  
  if (e.target === videoModal) {
    closeVideoModal();
  }
  if (e.target === blogModal) {
    closeBlogModal();
  }
});

