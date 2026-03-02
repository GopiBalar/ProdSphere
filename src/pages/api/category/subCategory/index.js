import connectDB from '@/lib/mongodb';
import SubCategories from '@/utils/models/SubCategories';
import { getValue, parseFormData, uploadImage } from '@/utils/helper/formUpload';
import Category from '@/utils/models/Category';

export const config = {
  api: { bodyParser: false },
};

export default async function handler(req, res) {
  await connectDB();

  if (req.method === 'POST') {
    const { fields, files } = await parseFormData(req);

    if (!fields.name || !fields.categoryId || !fields.userId) {
      return res.status(400).json({ message: 'Name, CategoryId and userId is required' });
    }

    const imgOriginalFile = files.imgOriginal?.[0];
    const imgCroppedFile = files.imgCropped?.[0];

    if (!imgOriginalFile)
      return res.status(400).json({ message: 'SubCategory Original Image is required' });
    if (!imgCroppedFile)
      return res.status(400).json({ message: 'SubCategory Cropped Image is required' });

    const name = getValue(fields.name);
    const desc = getValue(fields.desc) || '';
    const status = getValue(fields.status) || 'active';
    const imgOriginalUrl = await uploadImage(imgOriginalFile, 'subCategory/original');
    const imgCroppedUrl = await uploadImage(imgCroppedFile, 'subCategory/cropped');
    const categoryId = getValue(fields.categoryId);
    const userId = getValue(fields.userId);

    try {
      const newSubCategory = await SubCategories.create({
        name,
        desc,
        status,
        imgOriginal: imgOriginalUrl,
        imgCropped: imgCroppedUrl,
        categoryId,
        userId,
      });
      return res
        .status(201)
        .json({ success: true, message: 'Create SubCategory', data: newSubCategory });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  }

  if (req.method === 'GET') {
    try {
      const { userId } = req.query;
      if (!userId) {
        return res.status(400).json({ message: 'UserId is required' });
      }
      const subCategory = await SubCategories.find({ userId })
        .populate('categoryId')
        .sort({ createdAt: -1 });
      return res.status(200).json({ success: true, data: subCategory });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  }

  return res.status(405).json({ message: 'Method Not Allowed' });
}
