import connectDB from '@/lib/mongodb';
import Category from '@/utils/models/Category';
import { getValue, parseFormData, uploadImage } from '@/utils/helper/formUpload';

export const config = {
  api: { bodyParser: false },
};

export default async function handler(req, res) {
  await connectDB();
  const { userId } = req.query;

  if (req.method === 'POST') {
    const { fields, files } = await parseFormData(req);

    if (!fields.name || !fields.userId) {
      return res.status(400).json({ message: 'name and userId are required' });
    }

    const imgOriginalFile = files.imgOriginal?.[0];
    const imgCroppedFile = files.imgCropped?.[0];

    if (!imgOriginalFile)
      return res.status(400).json({ message: 'Category Original Image is required' });
    if (!imgCroppedFile)
      return res.status(400).json({ message: 'Category Cropped Image is required' });

    const name = getValue(fields.name);
    const desc = getValue(fields.desc) || '';
    const status = getValue(fields.status) || 'active';
    const imgOriginalUrl = await uploadImage(imgOriginalFile, 'category/original');
    const imgCroppedUrl = await uploadImage(imgCroppedFile, 'category/cropped');
    const userId = getValue(fields.userId);

    try {
      const newCategory = await Category.create({
        name,
        desc,
        status,
        imgOriginal: imgOriginalUrl,
        imgCropped: imgCroppedUrl,
        userId,
      });
      return res.status(201).json({ success: true, message: 'Create Category', data: newCategory });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  }

  if (req.method === 'GET') {
    try {
      let query = {};

      if (userId) {
        query.userId = userId;
      }

      const category = await Category.find(query).sort({ createdAt: -1 });
      return res.status(200).json({ success: true, data: category });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  }

  return res.status(405).json({ message: 'Method Not Allowed' });
}
