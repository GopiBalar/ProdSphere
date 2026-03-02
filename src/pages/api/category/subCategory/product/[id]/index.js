import connectDB from '@/lib/mongodb';
import { parseFormData, getValue, uploadImage } from '@/utils/helper/formUpload';
import Product from '@/utils/models/Product';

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

  if (!id) return res.status(400).json({ message: 'Product ID is required' });
  switch (method) {
    case 'GET':
      try {
        const product = await Product.findById({
          _id: id,
        })
          .populate('categoryId')
          .populate('subCategoryId');
        if (!product) return res.status(404).json({ message: 'Product not found' });
        return res.status(200).json({ success: true, data: product });
      } catch (error) {
        return res.status(500).json({ message: error.message });
      }

    case 'PUT':
      try {
        const { fields, files } = await parseFormData(req);

        const updateData = {};
        if (fields.title) updateData.title = getValue(fields.title);
        if (fields.price) updateData.price = parseFloat(getValue(fields.price));
        if (fields.desc) updateData.desc = getValue(fields.desc);
        if (fields.categoryId) updateData.categoryId = getValue(fields.categoryId);
        if (fields.subCategoryId) updateData.subCategoryId = getValue(fields.subCategoryId);
        if (fields.colors) updateData.colors = getValue(fields.colors).split(',');
        if (fields.size) updateData.size = getValue(fields.size).split(',');
        if (fields.oldPrice) updateData.oldPrice = parseFloat(getValue(fields.oldPrice)) || null;
        if (fields.discount) updateData.discount = parseFloat(getValue(fields.discount)) || null;

        const imgOriginalFile = files.imgOriginal?.[0];
        const imgCroppedFile = files.imgCropped?.[0];

        if (imgCroppedFile) {
          const imgCroppedUrl = await uploadImage(imgCroppedFile, 'products/cropped');
          updateData.imgCropped = imgCroppedUrl;
        }
        if (imgOriginalFile) {
          const imgOriginalUrl = await uploadImage(imgOriginalFile, 'products/original');
          updateData.imgOriginal = imgOriginalUrl;
        }

        const updatedProduct = await Product.findByIdAndUpdate(
          {
            _id: id,
          },
          updateData,
          { new: true }
        );
        if (!updatedProduct) return res.status(404).json({ message: 'Product not found' });

        return res
          .status(200)
          .json({ success: true, message: 'Product updated', data: updatedProduct });
      } catch (error) {
        return res.status(500).json({ message: error.message });
      }

    case 'DELETE':
      try {
        const deletedProduct = await Product.findByIdAndDelete(id);
        if (!deletedProduct) return res.status(404).json({ message: 'Product not found' });

        return res
          .status(200)
          .json({ success: true, message: 'Product deleted successfully', data: deletedProduct });
      } catch (error) {
        return res.status(500).json({ message: error.message });
      }

    default:
      res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
      return res.status(405).end(`Method ${method} Not Allowed`);
  }
}
