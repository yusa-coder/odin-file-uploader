const router = require("express").Router();
const auth = require("../middleware/auth");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

/* CREATE */
router.post("/", auth, async (req, res) => {
  try {
    const folder = await prisma.folder.create({
      data: {
        name: req.body.name,
        userId: req.user.id,
      },
    });

    res.json(folder);
  } catch {
    res.status(500).json({ message: "Create failed" });
  }
});

/* GET */
router.get("/", auth, async (req, res) => {
  try {
    const folders = await prisma.folder.findMany({
      where: { userId: req.user.id },
    });

    res.json(folders);
  } catch {
    res.status(500).json({ message: "Fetch failed" });
  }
});

/* DELETE */
router.delete("/:id", auth, async (req, res) => {
  try {
    await prisma.folder.delete({
      where: { id: req.params.id },
    });

    res.json({ message: "Deleted" });
  } catch {
    res.status(500).json({ message: "Delete failed" });
  }
});

module.exports = router;