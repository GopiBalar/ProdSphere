import connectDB from '@/lib/mongodb';
import Category from '@/utils/models/Category';
import { getValue, parseFormData, uploadImage } from '@/utils/helper/formUpload';

export const config = {
  api: { bodyParser: false },
};

export default async function handler(req, res) {
  await connectDB();
  const {
    query: { id },
    method,
  } = req;

  if (!id) {
    return res.status(400).json({ message: 'Category ID is required' });
  }

  switch (method) {
    case 'PUT':
      try {
        const { fields, files } = await parseFormData(req);

        const updateData = {};

        if (fields.name) updateData.name = getValue(fields.name);
        if (fields.desc) updateData.desc = getValue(fields.desc);
        if (fields.status) updateData.status = getValue(fields.status);
        if (fields.userId) updateData.userId = getValue(fields.userId);

        const imgOriginalFile = files.imgOriginal?.[0];
        const imgCroppedFile = files.imgCropped?.[0];

        if (imgCroppedFile) {
          const imgCroppedUrl = await uploadImage(imgCroppedFile, 'category/cropped');
          updateData.imgCropped = imgCroppedUrl;
        }
        if (imgOriginalFile) {
          const imgOriginalUrl = await uploadImage(imgOriginalFile, 'category/original');
          updateData.imgOriginal = imgOriginalUrl;
        }

        const updatedCategory = await Category.findByIdAndUpdate({ _id: id }, updateData, {
          new: true,
        });

        if (!updatedCategory) {
          return res.status(404).json({ message: 'Category not found in database' });
        }

        return res.status(200).json({
          success: true,
          message: 'Update Category',
          data: updatedCategory,
        });
      } catch (err) {
        return res.status(500).json({ message: err.message });
      }

    case 'DELETE':
      try {
        const deletedCategory = await Category.findByIdAndDelete(id);

        if (!deletedCategory) {
          return res.status(404).json({ message: 'Category not found' });
        }

        return res.status(200).json({
          success: true,
          message: 'Delete Category',
          data: deletedCategory,
        });
      } catch (err) {
        return res.status(500).json({ message: err.message });
      }

    case 'GET':
      try {
        const category = await Category.findById({ _id: id }).populate('userId');

        if (!category) {
          return res.status(404).json({ message: 'Category not found' });
        }

        return res.status(200).json({
          success: true,
          data: category,
        });
      } catch (err) {
        return res.status(500).json({ message: err.message });
      }

    default:
      return res.status(405).json({ message: 'Method Not Allowed' });
  }
}
