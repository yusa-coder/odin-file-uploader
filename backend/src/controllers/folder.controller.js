const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

/* CREATE FOLDER */
exports.createFolder = async (req, res) => {
  try {
    const folder = await prisma.folder.create({
      data: {
        name: req.body.name,
        userId: req.user.id
      }
    });

    res.json(folder);
  } catch (err) {
    res.status(500).json({ message: "Error creating folder" });
  }
};

/* GET ALL FOLDERS */
exports.getFolders = async (req, res) => {
  try {
    const folders = await prisma.folder.findMany({
      where: { userId: req.user.id },
      include: { files: true }
    });

    res.json(folders);
  } catch (err) {
    res.status(500).json({ message: "Error fetching folders" });
  }
};

/* DELETE FOLDER */
exports.deleteFolder = async (req, res) => {
  try {
    await prisma.folder.delete({
      where: { id: req.params.id }
    });

    res.json({ message: "Folder deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting folder" });
  }
};

/* GET SINGLE FOLDER */
exports.getFolderById = async (req, res) => {
  try {
    const folder = await prisma.folder.findUnique({
      where: { id: req.params.id },
      include: { files: true }
    });

    res.json(folder);
  } catch (err) {
    res.status(500).json({ message: "Error fetching folder" });
  }
};