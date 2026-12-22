import mongoose from 'mongoose';
export default mongoose.model('AdminUser', new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, match: /^\S+@\S+\.\S+$/ },
  password: { type: String, required: true }, // bcrypt hash, never plain text
  role: { type: String, enum: ['admin'], default: 'admin' }
}));
