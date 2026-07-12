const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const {
  createComplaint,
  getMyComplaints,
  getAllComplaints,
  getComplaintStats,
  updateComplaint,
  deleteComplaint,
} = require('../controllers/complaintController');

const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Ensure uploads folder exists
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Multer Storage Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    // Sanitize filename to avoid weird character issues
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  },
});

// File filter (optional but good for validation)
const fileFilter = (req, file, cb) => {
  const allowedExtensions = /jpeg|jpg|png|webp/;
  const mimetype = allowedExtensions.test(file.mimetype);
  const extname = allowedExtensions.test(path.extname(file.originalname).toLowerCase());

  if (mimetype && extname) {
    return cb(null, true);
  }
  cb(new Error('Only image files (jpeg, jpg, png, webp) are allowed!'));
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

// Citizen Routes
router.post(
  '/',
  protect,
  authorize('citizen'),
  (req, res, next) => {
    // Wrap multer call to handle file filter errors gracefully
    upload.single('image')(req, res, (err) => {
      if (err) {
        return res.status(400).json({ success: false, message: err.message });
      }
      next();
    });
  },
  createComplaint
);

router.get('/my', protect, authorize('citizen'), getMyComplaints);

// Officer Routes
router.get('/', protect, authorize('officer'), getAllComplaints);
router.get('/stats', protect, authorize('officer'), getComplaintStats);
router.put('/:id', protect, authorize('officer'), updateComplaint);
router.delete('/:id', protect, authorize('officer'), deleteComplaint);

module.exports = router;
