const { upload, compressImage } = require('../config/multer');
const { error } = require('../utils/response');

const uploadSingle = (fieldName) => {
  return (req, res, next) => {
    console.log('=== UPLOAD MIDDLEWARE START ===');
    console.log('Field name:', fieldName);
    console.log('Content-Type:', req.headers['content-type']);
    
    const uploadHandler = upload.single(fieldName);
    
    uploadHandler(req, res, (err) => {
      if (err) {
        console.error('❌ Upload error:', err);
        return error(res, err.message, 400);
      }
      
      console.log('✅ After multer upload');
      console.log('req.file:', req.file);
      console.log('req.body:', req.body);
      
      if (!req.file) {
        console.log('⚠️ No file uploaded, continuing without image');
        return next();
      }
      
      // Compress image setelah upload
      compressImage(req, res, next);
    });
  };
};

module.exports = {
  uploadSingle
};
