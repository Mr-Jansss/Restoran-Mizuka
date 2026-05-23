const multer = require('multer');
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');
const config = require('./env');

// Pastikan folder upload ada
const uploadDir = config.upload.path;
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Temporary storage untuk multer
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Hanya file gambar yang diperbolehkan (jpeg, jpg, png, gif, webp)'));
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: config.upload.maxSize },
  fileFilter: fileFilter
});

// Middleware untuk optimize gambar setelah upload (NO COMPRESSION, HIGH QUALITY)
const compressImage = async (req, res, next) => {
  if (!req.file) {
    return next();
  }

  try {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const filename = 'menu-' + uniqueSuffix + '.webp';
    const filepath = path.join(uploadDir, filename);

    // Get original image metadata
    const metadata = await sharp(req.file.buffer).metadata();

    // Optimize gambar dengan HIGH QUALITY (no resize, preserve resolution)
    // Max width 1200px untuk web optimization (masih HD quality)
    const maxWidth = 1200;
    const shouldResize = metadata.width > maxWidth;

    let sharpInstance = sharp(req.file.buffer);

    if (shouldResize) {
      // Only resize if image is too large (>1200px width)
      // Maintain aspect ratio
      sharpInstance = sharpInstance.resize(maxWidth, null, {
        fit: 'inside',
        withoutEnlargement: true
      });
    }

    // Convert to WebP with HIGH quality (90%)
    await sharpInstance
      .webp({ quality: 90, effort: 6 }) // High quality, good compression
      .toFile(filepath);

    // Update req.file dengan info file yang sudah dioptimize
    req.file.filename = filename;
    req.file.path = filepath;

    next();
  } catch (error) {
    next(error);
  }
};

module.exports = { upload, compressImage };
