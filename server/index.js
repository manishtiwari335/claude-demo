const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { PDFDocument } = require('pdf-lib');
const sharp = require('sharp');

const app = express();
const PORT = 5000;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// ── Accepted MIME types ──────────────────────────────────
const ACCEPTED = new Set([
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/gif',
  'image/bmp',
  'image/tiff',
]);

// ── Multer: store uploads in memory ─────────────────────
const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: (req, file, cb) => {
    if (ACCEPTED.has(file.mimetype)) cb(null, true);
    else cb(new Error(`Unsupported file type: ${file.mimetype}`), false);
  },
});

// ── Convert any image buffer → PNG buffer via sharp ─────
async function toPngBuffer(buffer) {
  return sharp(buffer).png().toBuffer();
}

// ── Embed a single file as page(s) into the merged doc ──
async function appendFile(merged, file) {
  if (file.mimetype === 'application/pdf') {
    const doc = await PDFDocument.load(file.buffer);
    const pages = await merged.copyPages(doc, doc.getPageIndices());
    pages.forEach((page) => merged.addPage(page));
    return;
  }

  // Image handling
  let imgBytes = file.buffer;

  if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/jpg') {
    const img = await merged.embedJpg(imgBytes);
    const page = merged.addPage([img.width, img.height]);
    page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
  } else {
    // PNG, WebP, GIF, BMP, TIFF → normalise to PNG first
    const pngBytes = await toPngBuffer(imgBytes);
    const img = await merged.embedPng(pngBytes);
    const page = merged.addPage([img.width, img.height]);
    page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
  }
}

// ── POST /api/merge ──────────────────────────────────────
app.post('/api/merge', upload.array('pdfs', 50), async (req, res) => {
  try {
    if (!req.files || req.files.length < 2) {
      return res.status(400).json({ error: 'Please upload at least 2 files.' });
    }

    const merged = await PDFDocument.create();
    for (const file of req.files) {
      await appendFile(merged, file);
    }

    const mergedBytes = await merged.save();
    const fileName = `merged_${Date.now()}.pdf`;

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${fileName}"`,
      'Content-Length': mergedBytes.length,
    });

    res.send(Buffer.from(mergedBytes));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Merge failed. Ensure all files are valid PDFs or images.' });
  }
});

// ── Health check ─────────────────────────────────────────
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`PDFusion server running at http://localhost:${PORT}`);
});
