const cloudinary = require('../config/cloudinary');
const streamifier = require('streamifier');

function uploadBuffer(buffer, folder = 'mern-todo') {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: 'image' },
      (err, result) => (err ? reject(err) : resolve(result))
    );
    streamifier.createReadStream(buffer).pipe(stream);
  });
}

async function destroy(publicId) {
  if (!publicId) return { result: 'skipped' };
  return cloudinary.uploader.destroy(publicId);
}

module.exports = { uploadBuffer, destroy };
