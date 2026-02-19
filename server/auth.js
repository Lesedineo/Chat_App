const express = require("express");
const router = express.Router();
const db = require("./db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_change_me";

router.post("/signup", async (req, res) => {
  const { email, username, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: "email and password required" });
  try {
    const hash = bcrypt.hashSync(password, 10);
    const info = await db.run(
      "INSERT INTO users (email, username, password) VALUES (?, ?, ?)",
      [email, username || email.split("@")[0], hash],
    );
    const user = {
      id: info.lastID,
      email,
      username: username || email.split("@")[0],
    };
    const token = jwt.sign(user, JWT_SECRET);
    res.json({ token, user });
  } catch (err) {
    res
      .status(400)
      .json({ error: "Could not create user", detail: err.message });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: "email and password required" });
  try {
    const row = await db.get(
      "SELECT id, email, username, password FROM users WHERE email = ?",
      [email],
    );
    if (!row) return res.status(400).json({ error: "Invalid credentials" });
    const ok = bcrypt.compareSync(password, row.password);
    if (!ok) return res.status(400).json({ error: "Invalid credentials" });
    const user = { id: row.id, email: row.email, username: row.username };
    const token = jwt.sign(user, JWT_SECRET);
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/me", (req, res) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: "No token" });
  const token = auth.split(" ")[1];
  try {
    const user = jwt.verify(token, JWT_SECRET);
    res.json({ user });
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
});

module.exports = router;
