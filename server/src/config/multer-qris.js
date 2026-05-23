const multer = require('multer');
const path = require('path');
const fs = require('fs');

// QRIS upload (no compression, keep original quality)
const qrisDir = path.join(__dirname, '../uploads/qris');
if (!fs.existsSync(qrisDir)) {
  fs.mkdirSync(qrisDir, { recursive: true });
}

const qrisStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, qrisDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'qris-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const qrisFileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Hanya file gambar yang diperbolehkan (jpeg, jpg, png, webp)'));
  }
};

const uploadQris = multer({
  storage: qrisStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: qrisFileFilter
});

// Payment proof upload (no compression, keep original quality)
const paymentProofDir = path.join(__dirname, '../uploads/payment-proofs');
if (!fs.existsSync(paymentProofDir)) {
  fs.mkdirSync(paymentProofDir, { recursive: true });
}

const paymentProofStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, paymentProofDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'payment-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const paymentProofFileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Hanya file gambar yang diperbolehkan (jpeg, jpg, png, webp)'));
  }
};

const uploadPaymentProof = multer({
  storage: paymentProofStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: paymentProofFileFilter
});

module.exports = { uploadQris, uploadPaymentProof };
