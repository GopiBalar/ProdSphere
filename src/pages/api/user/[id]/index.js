import connectDB from '@/lib/mongodb';
import User from '@/utils/models/User';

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
    return res.status(400).json({ message: 'user ID is required' });
  }

  switch (method) {
    case 'GET':
      try {
        const user = await User.findById({ _id: id }).populate('followers following', 'name image');

        if (!user) {
          return res.status(404).json({ message: 'User not found' });
        }

        return res.status(200).json({
          success: true,
          data: user,
        });
      } catch (err) {
        return res.status(500).json({ message: err.message });
      }

    default:
      return res.status(405).json({ message: 'Method Not Allowed' });
  }
}
