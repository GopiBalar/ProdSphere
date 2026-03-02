import connectDB from '@/lib/mongodb';
import User from '@/utils/models/User';
import Product from '@/utils/models/Product';

export default async function handler(req, res) {
  if (req.method !== 'PUT') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { userId, productId } = req.body;

  if (!userId || !productId) {
    return res.status(400).json({ error: 'userId and productId are required' });
  }

  try {
    await connectDB();

    const user = await User.findById(userId);
    const product = await Product.findById(productId);

    if (!user || !product) {
      return res.status(404).json({ error: 'User or product not found' });
    }

    const alreadyInWishlist = user.wishlist.includes(productId);

    if (alreadyInWishlist) {
      user.wishlist = user.wishlist.filter((id) => id.toString() !== productId.toString());
    } else {
      user.wishlist.push(productId);
    }

    await user.save();

    return res.status(200).json({
      success: true,
      wishlist: user.wishlist,
      productId,
      message: alreadyInWishlist ? 'Removed from wishlist' : 'Added to wishlist',
    });
  } catch (error) {
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
