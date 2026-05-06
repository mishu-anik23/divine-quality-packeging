const router = require('express').Router();
const multer = require('multer');
const path   = require('path');
const fs     = require('fs');
const { v4: uuidv4 } = require('uuid');
const db     = require('../db');

const UPLOAD_DIR = process.env.UPLOAD_DIR || './uploads';
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const ALLOWED_TYPES = [
  'application/pdf',
  'image/png', 'image/jpeg', 'image/tiff',
  'application/postscript',         // .ai / .eps
  'application/illustrator',
];
const MAX_SIZE = (parseInt(process.env.MAX_FILE_SIZE_MB) || 50) * 1024 * 1024;

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename:    (_req, file, cb) => {
    const ext  = path.extname(file.originalname).toLowerCase();
    const safe = `${uuidv4()}${ext}`;
    cb(null, safe);
  },
});

const upload = multer({
  storage,
  limits:      { fileSize: MAX_SIZE },
  fileFilter:  (_req, file, cb) => {
    if (ALLOWED_TYPES.includes(file.mimetype)) return cb(null, true);
    cb(new Error(`Unsupported file type: ${file.mimetype}`));
  },
});

// POST /api/upload/artwork
router.post('/artwork', upload.single('artwork'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded.' });

    const { quoteRequestId } = req.body;

    // Optionally persist to artworks table
    if (quoteRequestId) {
      await db.query(
        `INSERT INTO artworks (quote_request_id, original_name, stored_path, mime_type, size_bytes)
         VALUES ($1,$2,$3,$4,$5)`,
        [quoteRequestId, req.file.originalname, req.file.path, req.file.mimetype, req.file.size]
      );
    }

    res.status(201).json({
      success:      true,
      artworkUrl:   `/uploads/${req.file.filename}`,
      originalName: req.file.originalname,
      sizeBytes:    req.file.size,
      mimeType:     req.file.mimetype,
    });
  } catch (err) {
    console.error('[POST /upload/artwork]', err);
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json({ error: `File exceeds ${process.env.MAX_FILE_SIZE_MB || 50} MB limit.` });
    }
    res.status(500).json({ error: err.message || 'Upload failed.' });
  }
});

module.exports = router;
