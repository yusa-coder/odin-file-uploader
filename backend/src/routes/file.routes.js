const router = require("express").Router();
const multer = require("multer");
const auth = require("../middleware/auth");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

/* MULTER CONFIG */
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

/* UPLOAD FILE */
router.post("/upload", auth, upload.single("file"), async (req, res) => {
  try {
    const file = await prisma.file.create({
      data: {
        name: req.file.originalname,
        path: req.file.path,
        size: req.file.size,
        type: req.file.mimetype,
        userId: req.user.id,
        folderId: req.body.folderId || null
      }
    });

    res.json(file);
  } catch (err) {
    res.status(500).json({ message: "Upload failed" });
  }
});

/* GET FILE DETAILS */
router.get("/:id", auth, async (req, res) => {
  try {
    const file = await prisma.file.findUnique({
      where: { id: req.params.id }
    });

    res.json(file);
  } catch (err) {
    res.status(500).json({ message: "File not found" });
  }
});

/* DOWNLOAD FILE */
router.get("/download/:id", auth, async (req, res) => {
  try {
    const file = await prisma.file.findUnique({
      where: { id: req.params.id }
    });

    if (!file) {
      return res.status(404).json({ message: "File not found" });
    }

    res.download(file.path);
  } catch (err) {
    res.status(500).json({ message: "Download failed" });
  }
});

module.exports = router;