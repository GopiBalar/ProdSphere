import connectDB from '@/lib/mongodb';
import User from '@/utils/models/User';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    await connectDB();

    const users = await User.aggregate([
      {
        $addFields: {
          rolePriority: {
            $switch: {
              branches: [
                { case: { $eq: ['$role', 'superAdmin'] }, then: 1 },
                { case: { $eq: ['$role', 'admin'] }, then: 2 },
                { case: { $eq: ['$role', 'user'] }, then: 3 },
              ],
              default: 99,
            },
          },
        },
      },
      { $sort: { rolePriority: 1, name: 1 } },
      { $project: { password: 0, token: 0, rolePriority: 0 } },
    ]);

    return res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' });
  }
}
