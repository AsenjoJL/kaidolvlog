// Script to change admin username and password
// Usage: node scripts/change-admin.js

require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function changeAdmin() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('Connected to MongoDB Atlas\n');

    // Get current admin
    const currentAdmin = await Admin.findOne();
    
    if (!currentAdmin) {
      console.log('No admin found. Creating new admin...\n');
      
      const newUsername = await question('Enter new username: ');
      const newPassword = await question('Enter new password: ');
      
      const newAdmin = new Admin({
        username: newUsername,
        password: newPassword
      });
      
      await newAdmin.save();
      console.log(`\n✅ New admin created successfully!`);
      console.log(`Username: ${newUsername}`);
      
    } else {
      console.log(`Current admin username: ${currentAdmin.username}\n`);
      
      const action = await question('What would you like to do?\n1. Change username\n2. Change password\n3. Change both\nEnter choice (1/2/3): ');
      
      if (action === '1' || action === '3') {
        const newUsername = await question('Enter new username: ');
        currentAdmin.username = newUsername;
      }
      
      if (action === '2' || action === '3') {
        const newPassword = await question('Enter new password: ');
        currentAdmin.password = newPassword;
      }
      
      await currentAdmin.save();
      console.log(`\n✅ Admin credentials updated successfully!`);
      console.log(`New username: ${currentAdmin.username}`);
    }
    
    rl.close();
    await mongoose.connection.close();
    process.exit(0);
    
  } catch (error) {
    console.error('Error:', error.message);
    rl.close();
    await mongoose.connection.close();
    process.exit(1);
  }
}

changeAdmin();

