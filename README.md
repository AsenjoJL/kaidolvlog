# 🌾 Farmer Vlogger Website

A full-stack website for a farmer vlogger who posts content on Facebook. This website serves as a central hub for farming videos, blog posts, and farm-related content.

## 🚀 Features

- **Public Pages:**
  - Home page with featured videos and latest blogs
  - Videos page with Facebook video embeds and category filters
  - Blogs page with farming tips and guides
  - Gallery page with farm photos
  - About page with farmer's story
  - Contact page with contact form

- **Admin Dashboard:**
  - Secure JWT-based authentication
  - Add, edit, and delete videos
  - Add, edit, and delete blog posts
  - Simple, clean admin interface

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3 (responsive, mobile-first design)
- Vanilla JavaScript
- Fetch API for backend communication

### Backend
- Node.js
- Express.js
- REST API
- JWT authentication
- bcrypt password hashing

### Database
- MongoDB Atlas

## 📁 Project Structure

```
farmer-vlog-website/
├── backend/
│   ├── models/
│   │   ├── Video.js
│   │   ├── Blog.js
│   │   └── Admin.js
│   ├── routes/
│   │   ├── videos.js
│   │   ├── blogs.js
│   │   └── auth.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── index.html
│   ├── videos.html
│   ├── blogs.html
│   ├── gallery.html
│   ├── about.html
│   ├── contact.html
│   ├── admin/
│   │   ├── login.html
│   │   └── dashboard.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── api.js
│       ├── home.js
│       ├── videos.js
│       ├── blogs.js
│       ├── contact.js
│       ├── admin-login.js
│       └── admin-dashboard.js
│
└── README.md
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=3000
MONGODB_URI=your_mongodb_atlas_connection_string_here
JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
NODE_ENV=development
```

4. Update the MongoDB connection string in `.env` with your MongoDB Atlas connection string.

5. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The backend server will run on `http://localhost:3000`

### Frontend Setup

1. The frontend is static HTML/CSS/JS, so no build process is required.

2. You can serve it using:
   - A simple HTTP server (Python: `python -m http.server 8000`)
   - VS Code Live Server extension
   - Any static file server

3. **Important:** Update the API URL in `frontend/js/api.js` if your backend runs on a different port:
```javascript
const API_BASE_URL = 'http://localhost:3000/api';
```

## 🔐 Default Admin Credentials

When you first run the server, a default admin account is created:
- **Username:** `admin`
- **Password:** `admin123`

⚠️ **IMPORTANT:** Change these credentials in production! You can do this by:
1. Logging into the admin dashboard
2. Or manually updating the admin document in MongoDB

## 📝 API Endpoints

### Public Endpoints

- `GET /api/videos` - Get all videos (optional query: `?category=Vegetables`)
- `GET /api/videos/:id` - Get single video
- `GET /api/blogs` - Get all blogs
- `GET /api/blogs/:id` - Get single blog

### Admin Endpoints (Require JWT Token)

- `POST /api/auth/login` - Admin login
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/videos` - Create video
- `PUT /api/videos/:id` - Update video
- `DELETE /api/videos/:id` - Delete video
- `POST /api/blogs` - Create blog
- `PUT /api/blogs/:id` - Update blog
- `DELETE /api/blogs/:id` - Delete blog

## 🎥 Facebook Video Embedding

Videos are embedded using Facebook's video embed iframe. The format used is:
```html
<iframe
  src="https://www.facebook.com/plugins/video.php?href=FACEBOOK_VIDEO_URL"
  width="100%"
  height="315"
  style="border:none;overflow:hidden"
  scrolling="no"
  frameborder="0"
  allowfullscreen="true">
</iframe>
```

**Note:** Videos must be public and from a Facebook Page to be embeddable.

## 🗄️ Database Models

### Video Schema
```javascript
{
  title: String,
  description: String,
  facebookVideoUrl: String,
  category: String, // Vegetables, Harvest, Tips, Farm Life
  createdAt: Date
}
```

### Blog Schema
```javascript
{
  title: String,
  content: String,
  image: String (optional),
  createdAt: Date
}
```

### Admin Schema
```javascript
{
  username: String,
  password: String (hashed)
}
```

## 🎨 Design Features

- Agricultural/farming theme with green and earth-tone colors
- Responsive, mobile-first design
- Clean and simple layout
- Large, readable text
- Smooth transitions and hover effects

## 🚀 Usage

1. **Start the backend server:**
   ```bash
   cd backend
   npm start
   ```

2. **Open the frontend:**
   - Open `frontend/index.html` in a browser
   - Or serve it using a local server

3. **Access admin dashboard:**
   - Navigate to `frontend/admin/login.html`
   - Login with default credentials (admin/admin123)
   - Manage videos and blogs from the dashboard

## 📱 Responsive Design

The website is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🔒 Security Notes

- Passwords are hashed using bcrypt
- JWT tokens are used for authentication
- Admin routes are protected by authentication middleware
- Change default admin credentials in production
- Use a strong JWT_SECRET in production

## 🐛 Troubleshooting

### Backend won't start
- Check if MongoDB connection string is correct
- Ensure port 3000 is not already in use
- Check `.env` file exists and has correct values

### Frontend can't connect to API
- Verify backend server is running
- Check API_BASE_URL in `frontend/js/api.js`
- Check CORS settings (should be enabled by default)

### Videos not embedding
- Ensure Facebook video URLs are from a public Facebook Page
- Check that videos are set to public visibility
- Verify the URL format is correct

## 📄 License

This project is open source and available for use.

## 👨‍🌾 Support

For questions or issues, please check the code comments or create an issue in the repository.

---

**Happy Farming! 🌾**



