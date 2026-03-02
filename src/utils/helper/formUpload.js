import formidable from 'formidable';
import fs from 'fs';
import { v2 as cloudinary } from 'cloudinary';

// cloudinary config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Parse form-data (Promise based)
export function parseFormData(req) {
  const form = formidable({ keepExtensions: true });
  return new Promise((resolve, reject) => {
    form.parse(req, (err, fields, files) => {
      if (err) reject(err);
      else resolve({ fields, files });
    });
  });
}

// Upload file to cloudinary
export async function uploadImage(file, folderName = 'uploads') {
  const filePath = file.filepath;
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder: folderName,
      use_filename: true,
    });
    fs.unlinkSync(filePath); // remove temp file
    return result.secure_url;
  } catch (err) {
    throw new Error('Image upload failed');
  }
}

// get first value from formidable field
export function getValue(field) {
  return Array.isArray(field) ? field[0] : field;
}
