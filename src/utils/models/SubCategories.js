import mongoose from 'mongoose';

const SubCategoriesSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    desc: { type: String },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
    imgCropped: { type: String },
    imgOriginal: { type: String, required: true },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.SubCategory || mongoose.model('SubCategory', SubCategoriesSchema);
