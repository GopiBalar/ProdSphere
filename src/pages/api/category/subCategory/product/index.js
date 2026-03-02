import connectDB from '@/lib/mongodb';
import Product from '@/utils/models/Product';
import { getValue, parseFormData, uploadImage } from '@/utils/helper/formUpload';
import Category from '@/utils/models/Category';
import SubCategories from '@/utils/models/SubCategories';

export const config = {
  api: { bodyParser: false },
};

export default async function handler(req, res) {
  await connectDB();

  if (req.method === 'POST') {
    const { fields, files } = await parseFormData(req);

    if (
      !fields.title ||
      !fields.price ||
      !fields.userId ||
      !fields.categoryId ||
      !fields.subCategoryId
    ) {
      return res
        .status(400)
        .json({ message: 'Title, price, userId, categoryId and subCategoryId are required' });
    }

    const imgOriginalFile = files.imgOriginal?.[0];
    const imgCroppedFile = files.imgCropped?.[0];

    if (!imgOriginalFile)
      return res.status(400).json({ message: 'Product Original Image is required' });
    if (!imgCroppedFile)
      return res.status(400).json({ message: 'Product Cropped Image is required' });

    const title = getValue(fields.title);
    const price = parseFloat(getValue(fields.price));
    const userId = getValue(fields.userId);
    const desc = getValue(fields.desc) || '';
    const categoryId = getValue(fields.categoryId);
    const subCategoryId = getValue(fields.subCategoryId) || null;
    const colors = getValue(fields.colors)?.split(',') || [];
    const size = getValue(fields.size)?.split(',') || [];
    const oldPrice = parseFloat(getValue(fields.oldPrice)) || null;
    const discount = parseFloat(getValue(fields.discount)) || 0;
    const imgOriginalUrl = await uploadImage(imgOriginalFile, 'products/original');
    const imgCroppedUrl = await uploadImage(imgCroppedFile, 'products/cropped');

    try {
      const createData = {
        title,
        price,
        userId,
        imgOriginal: imgOriginalUrl,
        imgCropped: imgCroppedUrl,
        desc,
        categoryId,
        subCategoryId,
        colors,
        size,
        oldPrice,
        discount,
      };

      const newProduct = await Product.create(createData);
      return res.status(201).json({ success: true, message: 'Product created', data: newProduct });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  }

  if (req.method === 'GET') {
    try {
      const { userId } = req.query;
      const query = userId ? { userId } : {};
      const products = await Product.find(query)
        .populate('categoryId')
        .populate('subCategoryId')
        .populate('userId')
        .sort({ createdAt: -1 });
      return res.status(200).json({ success: true, data: products });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  }

  // if method is neither GET nor POST
  return res.status(405).json({ message: 'Method Not Allowed' });
}
