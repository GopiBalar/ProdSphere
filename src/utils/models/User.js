import mongoose from 'mongoose';

const PROVIDERS = {
  CREDENTIALS: 'credentials',
  GOOGLE: 'google',
};

const ROLES = {
  USER: 'user',
  ADMIN: 'admin',
  SUPER_ADMIN: 'superAdmin',
};

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, required: true, unique: true },
  password: String,
  provider: { type: String, enum: Object.values(PROVIDERS), default: PROVIDERS.CREDENTIALS },
  image: { type: String },
  token: { type: String },
  role: { type: String, enum: Object.values(ROLES), default: ROLES.USER },
  adminMode: { type: Boolean, default: false },
  following: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  followers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
});

export default mongoose.models.User || mongoose.model('User', UserSchema);
