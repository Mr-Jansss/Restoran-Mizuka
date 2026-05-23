const { upload, compressImage } = require('../config/multer');
const { error } = require('../utils/response');

const uploadSingle = (fieldName) => {
  return (req, res, next) => {
    const uploadHandler = upload.single(fieldName);
    
    uploadHandler(req, res, (err) => {
      if (err) {
        return error(res, err.message, 400);
      }
      
      // Compress image setelah upload
      compressImage(req, res, next);
    });
  };
};

module.exports = {
  uploadSingle
};
