require("dotenv").config();

const express = require("express");
const session = require("express-session");
const passport = require("passport");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");

require("./config/passport");

const authRoutes = require("./routes/auth.routes");
const folderRoutes = require("./routes/folder.routes");

const app = express();
const prisma = new PrismaClient();

/* ✅ DATABASE CONNECT */
async function connectDB() {
  try {
    await prisma.$connect();
    console.log("🟢 Database connected successfully!");
  } catch (err) {
    console.log("🔴 DB connection failed:", err.message);
  }
}
connectDB();

/* ✅ CORS */
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

/* ✅ BODY */
app.use(express.json());

/* ✅ SESSION */
app.use(
  session({
    secret: "secret123",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    },
  })
);

/* ✅ PASSPORT */
app.use(passport.initialize());
app.use(passport.session());

/* ✅ ROUTES */
app.use("/auth", authRoutes);
app.use("/folders", folderRoutes);

app.listen(8080, () => {
  console.log("🚀 Server running on http://localhost:8080");
});