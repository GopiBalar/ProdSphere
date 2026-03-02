import connectDB from '@/lib/mongodb';
import { parseFormData, getValue, uploadImage } from '@/utils/helper/formUpload';
import SubCategories from '@/utils/models/SubCategories';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  await connectDB();

  const {
    query: { id },
    method,
  } = req;

  if (!id) return res.status(400).json({ message: 'Sub Category ID is required' });
  switch (method) {
    case 'GET':
      try {
        const subCategory = await SubCategories.findById({
          _id: id,
        }).populate('categoryId');
        if (!subCategory) return res.status(404).json({ message: 'Sub Category not found' });
        return res.status(200).json({ success: true, data: subCategory });
      } catch (error) {
        return res.status(500).json({ message: error.message });
      }

    case 'PUT':
      try {
        const { fields, files } = await parseFormData(req);

        const updateData = {};
        if (fields.name) updateData.name = getValue(fields.name);
        if (fields.desc) updateData.desc = getValue(fields.desc) || '';
        if (fields.categoryId) updateData.categoryId = getValue(fields.categoryId);
        if (fields.status) updateData.status = getValue(fields.status) || 'active';

        const imgOriginalFile = files.imgOriginal?.[0];
        const imgCroppedFile = files.imgCropped?.[0];

        if (imgCroppedFile) {
          const imgCroppedUrl = await uploadImage(imgCroppedFile, 'subCategory/cropped');
          updateData.imgCropped = imgCroppedUrl;
        }
        if (imgOriginalFile) {
          const imgOriginalUrl = await uploadImage(imgOriginalFile, 'subCategory/original');
          updateData.imgOriginal = imgOriginalUrl;
        }

        const updatedSubCategory = await SubCategories.findByIdAndUpdate(
          {
            _id: id,
          },
          updateData,
          { new: true }
        );
        if (!updatedSubCategory) return res.status(404).json({ message: 'Sub Category not found' });

        return res
          .status(200)
          .json({ success: true, message: 'Sub Category updated', data: updatedSubCategory });
      } catch (error) {
        return res.status(500).json({ message: error.message });
      }

    case 'DELETE':
      try {
        const deletedSubCategory = await SubCategories.findByIdAndDelete(id);
        if (!deletedSubCategory) return res.status(404).json({ message: 'Sub Category not found' });

        return res.status(200).json({
          success: true,
          message: 'Sub Category deleted successfully',
          data: deletedSubCategory,
        });
      } catch (error) {
        return res.status(500).json({ message: error.message });
      }

    default:
      res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
      return res.status(405).end(`Method ${method} Not Allowed`);
  }
}
