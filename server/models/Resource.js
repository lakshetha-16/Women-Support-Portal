import mongoose from 'mongoose';
const isUrl = v => {
  if (!v) return true; // optional field
  try { return ['http:', 'https:'].includes(new URL(v).protocol); } catch { return false; }
};
export default mongoose.model('Resource', new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  category: { type: String, required: true, enum: ['Rights', 'Scheme', 'Helpline', 'Organization'] },
  description: { type: String, required: true, trim: true, minlength: 20 },
  contactNumber: { type: String, trim: true },
  websiteLink: { type: String, trim: true, validate: [isUrl, 'Website link must be a valid http(s) URL'] },
  dateAdded: { type: Date, default: Date.now, immutable: true }
}));
