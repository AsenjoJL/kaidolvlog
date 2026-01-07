# 🚀 Quick Start Guide

Get your Farmer Vlogger website up and running in minutes!

## Step 1: Backend Setup

1. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   - Copy `ENV_TEMPLATE.txt` to `.env`
   - Or create a new `.env` file with:
   ```env
   PORT=3000
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_secret_key_here
   NODE_ENV=development
   ```

4. **Get MongoDB Atlas connection string:**
   - Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a free cluster
   - Click "Connect" → "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password
   - Paste it in `.env` as `MONGODB_URI`

5. **Start the server:**
   ```bash
   npm start
   ```
   
   You should see: `Server running on port 3000` and `Connected to MongoDB Atlas`

## Step 2: Frontend Setup

1. **Open the frontend:**
   - Option 1: Use VS Code Live Server extension
   - Option 2: Use Python HTTP server:
     ```bash
     cd frontend
     python -m http.server 8000
     ```
   - Option 3: Use Node.js http-server:
     ```bash
     npx http-server frontend -p 8000
     ```

2. **Access the website:**
   - Open browser to `http://localhost:8000` (or your chosen port)

## Step 3: Admin Access

1. **Navigate to admin login:**
   - Go to `http://localhost:8000/admin/login.html`

2. **Default credentials:**
   - Username: `admin`
   - Password: `admin123`

3. **Change password:**
   - After first login, consider changing the admin password in MongoDB
   - Or create a new admin account through MongoDB

## Step 4: Add Content

1. **Add a Facebook Video:**
   - Go to Admin Dashboard
   - Click "Manage Videos" tab
   - Click "Add New Video"
   - Fill in:
     - Title: "My First Farm Vlog"
     - Description: "Watch me harvest vegetables"
     - Facebook Video URL: `https://www.facebook.com/yourpage/videos/123456789`
     - Category: Choose from dropdown
   - Click "Save"

2. **Add a Blog Post:**
   - Go to Admin Dashboard
   - Click "Manage Blogs" tab
   - Click "Add New Blog"
   - Fill in title, content, and optional image URL
   - Click "Save"

## 🎥 Facebook Video URL Format

Your Facebook video URL should look like:
```
https://www.facebook.com/yourpagename/videos/123456789012345/
```

Or:
```
https://www.facebook.com/watch/?v=123456789012345
```

**Important:** Videos must be:
- From a Facebook Page (not personal profile)
- Set to Public visibility
- Accessible for embedding

## ✅ Verify Everything Works

1. **Backend Health Check:**
   - Visit: `http://localhost:3000/api/health`
   - Should return: `{"status":"OK","message":"Server is running"}`

2. **Frontend Pages:**
   - Home: Should show featured videos and blogs
   - Videos: Should display all videos with filters
   - Blogs: Should show all blog posts
   - Admin: Should allow login and content management

## 🐛 Troubleshooting

**Backend won't start:**
- Check MongoDB connection string in `.env`
- Ensure port 3000 is available
- Check Node.js version (v14+)

**Frontend can't load data:**
- Verify backend is running on port 3000
- Check browser console for errors
- Verify API URL in `frontend/js/api.js`

**Videos not embedding:**
- Ensure video is from a Facebook Page
- Check video is set to Public
- Verify URL format is correct

## 📝 Next Steps

- Customize the content in HTML files
- Update Facebook Page links
- Add your own farm photos to gallery
- Change admin credentials
- Deploy to production!

---

**Need help?** Check the main README.md for detailed documentation.

