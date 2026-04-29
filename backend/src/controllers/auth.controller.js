const bcrypt = require("bcrypt");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

/* REGISTER */
exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { username }],
      },
    });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        username,
        email,
        password: hashed,
      },
    });

    res.status(201).json({
      message: "User created successfully",
      user,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

/* LOGIN (used after passport) */
exports.loginSuccess = (req, res) => {
  res.json({
    message: "Login successful",
    user: req.user,
  });
};

/* LOGOUT */
exports.logout = (req, res) => {
  req.logout(() => {
    res.json({ message: "Logged out" });
  });
};

/* CURRENT USER */
exports.me = (req, res) => {
  res.json(req.user || null);
};