import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import User from './models/User.js';

const seed = async () => {
  await connectDB();

  const passwordHash = await User.hashPassword('Password123!');
  const demoUsers = [
    {
      name: 'Riya Sharma',
      company: 'SalesPulse Demo Team',
      email: 'admin@salespulse.demo',
      passwordHash,
      role: 'Admin',
      department: 'Sales',
    },
    {
      name: 'Kabir Verma',
      company: 'SalesPulse Demo Team',
      email: 'manager@salespulse.demo',
      passwordHash,
      role: 'Sales Manager',
      department: 'Sales',
    },
    {
      name: 'Ananya Rao',
      company: 'SalesPulse Demo Team',
      email: 'exec@salespulse.demo',
      passwordHash,
      role: 'Sales Executive',
      department: 'Customer Success',
    },
  ];

  for (const u of demoUsers) {
    await User.updateOne({ email: u.email }, { $setOnInsert: u }, { upsert: true });
  }

  console.log('Seeded demo users successfully.');
  await mongoose.disconnect();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
