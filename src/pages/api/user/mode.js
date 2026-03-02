import connectDB from '@/lib/mongodb';
import User from '@/utils/models/User';

export default async function handler(req, res) {
  await connectDB();

  if (req.method === 'PUT') {
    const { userId, adminMode } = req.body;

    if (!userId || adminMode === undefined) {
      return res.status(400).json({ message: 'User ID and admin mode are required' });
    }

    try {
      const user = await User.findByIdAndUpdate(userId, { adminMode: adminMode }, { new: true });

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      res.status(200).json({
        data: user,
      });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  }

  return res.status(405).json({ message: 'Method Not Allowed' });
}
