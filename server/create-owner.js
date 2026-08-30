require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User');

const createOwner = async () => {
  await connectDB();
  const ownerExists = await User.findOne({ role: 'owner' });
  if (ownerExists) {
    console.log('Owner មានរួចហើយ!');
    process.exit();
  }
  const owner = new User({
    name: 'Admin Owner',
    email: 'admin@store.com',
    password: 'password123',
    role: 'owner'
  });
  await owner.save();
  console.log('បង្កើត Admin Owner ជោគជ័យ! (Email: admin@store.com, Pass: password123)');
  process.exit();
};

createOwner();
