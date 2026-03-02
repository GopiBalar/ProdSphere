import connectDB from '@/lib/mongodb';
import Product from '@/utils/models/Product';

export default async function handler(req, res) {
  await connectDB();

  const {
    query: { userId },
    method,
  } = req;

  if (method === 'GET') {
    try {
      const products = await Product.find({ userId })
        .populate('categoryId')
        .populate('subCategoryId')
        .populate('userId', 'name image _id followers');
      res.status(200).json(products);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching products', error });
    }
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${method} Not Allowed`);
  }
}
