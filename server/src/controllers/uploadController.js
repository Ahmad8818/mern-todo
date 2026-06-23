const asyncHandler = require('../middlewares/asyncHandler');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const { uploadBuffer, destroy } = require('../services/cloudinaryService');

exports.upload = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, 'No image uploaded (field name must be "image")');
  const result = await uploadBuffer(req.file.buffer);
  res.status(201).json(
    new ApiResponse(201, {
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height,
      format: result.format,
      bytes: result.bytes,
    }, 'Image uploaded')
  );
});

exports.remove = asyncHandler(async (req, res) => {
  const publicId = decodeURIComponent(req.params.publicId);
  const result = await destroy(publicId);
  res.json(new ApiResponse(200, result, 'Image deleted'));
});
