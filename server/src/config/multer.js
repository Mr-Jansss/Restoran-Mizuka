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
  console.log('🔍 FILE FILTER CALLED');
  console.log('File object:', file);
  console.log('Field name:', file.fieldname);
  console.log('Original name:', file.originalname);
  console.log('Mimetype:', file.mimetype);
  
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    console.log('✅ File accepted');
    return cb(null, true);
  } else {
    console.log('❌ File rejected');
    cb(new Error('Hanya file gambar yang diperbolehkan (jpeg, jpg, png, gif, webp)'));
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: config.upload.maxSize },
  fileFilter: fileFilter
});

console.log('📦 Multer configured with:');
console.log('- Storage: memoryStorage');
console.log('- Max file size:', config.upload.maxSize);
console.log('- Upload dir:', uploadDir);

// Middleware untuk optimize gambar setelah upload (NO COMPRESSION, HIGH QUALITY)
const compressImage = async (req, res, next) => {
  console.log('=== COMPRESS IMAGE START ===');
  
  if (!req.file) {
    console.log('⚠️ No file in compressImage, skipping');
    return next();
  }

  try {
    console.log('📸 Compressing image');
    console.log('Original file buffer size:', req.file.buffer?.length || 0);
    console.log('Original filename:', req.file.originalname);
    console.log('Mimetype:', req.file.mimetype);
    
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const filename = 'menu-' + uniqueSuffix + '.webp';
    const filepath = path.join(uploadDir, filename);

    console.log('📁 Target filepath:', filepath);
    console.log('📁 Upload directory:', uploadDir);

    // Get original image metadata
    const metadata = await sharp(req.file.buffer).metadata();
    console.log('📊 Image metadata:', metadata);

    // Optimize gambar dengan HIGH QUALITY (no resize, preserve resolution)
    // Max width 1200px untuk web optimization (masih HD quality)
    const maxWidth = 1200;
    const shouldResize = metadata.width > maxWidth;

    let sharpInstance = sharp(req.file.buffer);

    if (shouldResize) {
      console.log(`🔄 Resizing from ${metadata.width}px to ${maxWidth}px`);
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

    console.log('✅ Image saved successfully to:', filepath);

    // Update req.file dengan info file yang sudah dioptimize
    req.file.filename = filename;
    req.file.path = filepath;

    console.log('✅ Updated req.file.filename:', req.file.filename);
    console.log('✅ Updated req.file.path:', req.file.path);
    console.log('=== COMPRESS IMAGE END ===');

    next();
  } catch (error) {
    console.error('❌ Error in compressImage:', error);
    next(error);
  }
};

module.exports = { upload, compressImage };
