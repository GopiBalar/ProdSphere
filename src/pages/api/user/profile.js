import connectDB from '@/lib/mongodb';
import User from '@/utils/models/User';
import { parseFormData, uploadImage, getValue } from '@/utils/helper/formUpload';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end('Method Not Allowed');

  await connectDB();

  try {
    const { fields, files } = await parseFormData(req);

    const name = getValue(fields.name);
    const id = getValue(fields.userId);
    const email = getValue(fields.email);

    if (!id) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    let imageUrl = null;
    const imageFile = files.image?.[0];
    if (imageFile) {
      imageUrl = await uploadImage(imageFile, 'user-profiles');
    }

    const updateData = { name, id, email };
    if (imageUrl) updateData.image = imageUrl;

    const updatedUser = await User.findByIdAndUpdate(id, updateData, { new: true });
    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    return res.status(200).json({
      success: true,
      data: updatedUser,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
