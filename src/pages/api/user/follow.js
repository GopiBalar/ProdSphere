import connectDB from '@/lib/mongodb';
import User from '@/utils/models/User';

export default async function handler(req, res) {
  if (req.method !== 'PUT') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { userId, targetUserId } = req.body;

  if (!userId || !targetUserId) {
    return res.status(400).json({ error: 'userId and targetUserId are required' });
  }

  try {
    await connectDB();

    const user = await User.findById(userId);
    const targetUser = await User.findById(targetUserId);

    if (!user || !targetUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    const alreadyFollowing = user.following.includes(targetUserId);

    if (alreadyFollowing) {
      user.following = user.following.filter((id) => id.toString() !== targetUserId);
      targetUser.followers = targetUser.followers.filter((id) => id.toString() !== userId);
    } else {
      user.following.push(targetUserId);
      targetUser.followers.push(userId);
    }

    await user.save();
    await targetUser.save();

    return res.status(200).json({
      success: true,
      following: user.following,
      followers: targetUser.followers,
      message: alreadyFollowing ? 'Unfollowed' : 'Followed',
    });
  } catch (error) {
    console.error('Follow API Error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
