import 'dotenv/config';
import dns from 'node:dns';

dns.setServers(['8.8.8.8', '8.8.4.4']);

import bcrypt from 'bcrypt';
import mongoose from 'mongoose';
import AdminUser from './models/AdminUser.js';
import Resource from './models/Resource.js';

// Verify every entry on its official website before you submit.
const data = [
  ['Rights', 'Protection of Women from Domestic Violence Act, 2005', 'Civil law protection against physical, emotional, sexual and economic abuse at home.', '', 'https://wcd.gov.in'],
  ['Rights', 'Sexual Harassment of Women at Workplace Act, 2013', 'Requires a safe workplace and a committee to receive complaints of sexual harassment.', '', 'https://shebox.wcd.gov.in'],
  ['Scheme', 'Pradhan Mantri Matru Vandana Yojana', 'Maternity benefit scheme giving cash support to eligible pregnant and lactating women.', '', 'https://pmmvy.wcd.gov.in'],
  ['Scheme', 'Sukanya Samriddhi Yojana', 'Small savings scheme that a parent or guardian can open for a girl child.', '', 'https://www.indiapost.gov.in'],
  ['Helpline', 'Emergency Response Support System', 'Single national emergency number for police, fire and ambulance help.', '112', ''],
  ['Helpline', 'Women Helpline', 'Round-the-clock help and referral for women facing violence or distress.', '181', 'https://missionshakti.wcd.gov.in'],
  ['Organization', 'National Commission for Women', 'Statutory body protecting the rights of women; runs a 24x7 women helpline.', '14490', 'https://www.ncw.gov.in'],
  ['Organization', 'National Legal Services Authority', 'Provides free legal services to eligible people, including women.', '15100', 'https://nalsa.gov.in']
].map(([category, title, description, contactNumber, websiteLink]) =>
  ({ category, title, description, contactNumber, websiteLink }));

const { MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env');
await mongoose.connect(MONGO_URI);
await AdminUser.findOneAndUpdate({ email: ADMIN_EMAIL.toLowerCase() },
  { name: 'Admin', role: 'admin', password: await bcrypt.hash(ADMIN_PASSWORD, 10) }, { upsert: true });
for (const r of data)
  await Resource.updateOne({ title: r.title }, { $setOnInsert: r }, { upsert: true });
console.log('Admin and sample resources are ready');
await mongoose.disconnect();
