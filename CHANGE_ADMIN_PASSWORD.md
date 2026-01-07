# How to Change Admin Username and Password

There are **3 methods** to change the admin credentials. Choose the one that's easiest for you.

---

## Method 1: Using the Script (Easiest) ⭐

### Steps:
1. **Open terminal/command prompt** in the project root
2. **Navigate to backend folder:**
   ```bash
   cd backend
   ```
3. **Run the script:**
   ```bash
   node scripts/change-admin.js
   ```
4. **Follow the prompts:**
   - Enter new username (or press Enter to keep current)
   - Enter new password
   - The script will update the credentials automatically

### Example:
```
$ cd backend
$ node scripts/change-admin.js
Connected to MongoDB Atlas

Current admin username: admin

What would you like to do?
1. Change username
2. Change password
3. Change both
Enter choice (1/2/3): 3
Enter new username: mynewadmin
Enter new password: MySecurePassword123

✅ Admin credentials updated successfully!
New username: mynewadmin
```

---

## Method 2: Through MongoDB Atlas (Web Interface)

### Steps:
1. **Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)**
2. **Log in** to your account
3. **Click "Browse Collections"** in your cluster
4. **Find the database:** `farmerVlogDB` (or your database name)
5. **Find the collection:** `admins`
6. **Click on the admin document** (should have username: "admin")
7. **Edit the document:**
   - To change **username**: Change the `username` field
   - To change **password**: You need to hash it first (see Method 3)
8. **Click "Update"** to save

⚠️ **Note:** For password, you'll need to hash it using bcrypt. Use Method 1 or 3 for password changes.

---

## Method 3: Using Node.js Console (Manual)

### Steps:
1. **Open terminal** in the `backend` folder
2. **Start Node.js:**
   ```bash
   node
   ```
3. **Run these commands:**
   ```javascript
   require('dotenv').config();
   const mongoose = require('mongoose');
   const Admin = require('./models/Admin');
   const bcrypt = require('bcryptjs');

   // Connect to MongoDB
   mongoose.connect(process.env.MONGODB_URI).then(async () => {
     console.log('Connected!');
     
     // Find admin
     const admin = await Admin.findOne({ username: 'admin' });
     
     // Change username
     admin.username = 'newusername';
     
     // Change password (will be hashed automatically)
     admin.password = 'newpassword123';
     
     // Save
     await admin.save();
     console.log('Admin updated!');
     
     mongoose.connection.close();
   });
   ```

---

## Method 4: Create a New Admin (Keep Old One)

If you want to create a **new admin account** without deleting the old one:

1. **Log in** to the admin dashboard with current credentials
2. **Or use Method 1** and it will create a new admin if none exists

---

## Security Tips 🔒

1. **Use a strong password:**
   - At least 8 characters
   - Mix of uppercase, lowercase, numbers, and symbols
   - Example: `MyFarm2024!Secure`

2. **Change default credentials immediately** in production

3. **Don't share** your admin credentials

4. **Keep your `.env` file** secure and never commit it to Git

---

## Troubleshooting

**Q: Script says "No admin found"**
- A: The script will create a new admin for you. Just enter username and password.

**Q: Can't connect to MongoDB**
- A: Check your `.env` file has the correct `MONGODB_URI`

**Q: Password not working after change**
- A: Make sure you're using the new password. Clear browser cache and try again.

**Q: Want to delete old admin?**
- A: Use MongoDB Atlas → Browse Collections → admins → Delete the document

---

## Quick Reference

**Current Default Credentials:**
- Username: `admin`
- Password: `admin123`

**Recommended Method:** Method 1 (Script) - It's the easiest and handles password hashing automatically!

