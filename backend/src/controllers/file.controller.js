const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

/* UPLOAD FILE */
exports.uploadFile = async (req, res) => {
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
};

/* GET FILE DETAILS */
exports.getFile = async (req, res) => {
  try {
    const file = await prisma.file.findUnique({
      where: { id: req.params.id }
    });

    res.json(file);
  } catch (err) {
    res.status(500).json({ message: "File not found" });
  }
};

/* DOWNLOAD FILE */
exports.downloadFile = async (req, res) => {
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
};

/* DELETE FILE */
exports.deleteFile = async (req, res) => {
  try {
    await prisma.file.delete({
      where: { id: req.params.id }
    });

    res.json({ message: "File deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
};