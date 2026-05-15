import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mysql from "mysql2/promise";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    const [rows] = await pool.query(
      "SELECT * FROM users WHERE username = ? AND password = ?",
      [username, password],
    );

    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: "Invalid login" });
    }

    res.json({ success: true, user: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.post("/signup", async (req, res) => {
  const { username, password } = req.body;

  const check = await pool.query("SELECT * FROM users WHERE username = ?", [
    username,
  ]);
  console.log(check[0]);

  if (check[0].length > 0) {
    return res
      .status(400)
      .json({ success: false, message: "Username already exists" });
  }

try {
  const [result] = await pool.query(
    "INSERT INTO users (username, password) VALUES (?, ?)",
    [username, password]
  );

  if (result.affectedRows === 0) {
    return res
      .status(401)
      .json({ success: false, message: "Invalid signup" });
  }

  res.json({
    success: true,
    user: {
      id: result.insertId,
      username,
    },
  });
} catch (err) {
  console.error(err);
  res.status(500).json({ error: err.message });
}
});

app.get("/bookings", async (req, res) => {
  const { adminID, booker_id } = req.query;

  let query = "SELECT * FROM bookings WHERE 1=1";
  let params = [];

  if (adminID) {
    query += " AND adminID = ?";
    params.push(adminID);
  }

  if (booker_id) {
    query += " AND booker_id = ?";
    params.push(booker_id);
  }

  const [rows] = await pool.query(query, params);
  res.json(rows);
});
app.post("/createBookings", async (req, res) => {
  const { adminID, booker_id, date, time, location, description } = req.body;

  if (!adminID || !booker_id) {
    return res.status(400).json({ message: "Missing data" });
  }

  try {
    const [result] = await pool.query(
      `INSERT INTO bookings (adminID, booker_id, date, time, location, description)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [adminID, booker_id, date, time, location, description]
    );

    res.json({ id: result.insertId });

  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(400).json({ message: "Time already booked" });
    }

    res.status(500).json({ error: err.message });
  }
});

app.delete("/bookings/:id", async (req, res) => {
  const { admin } = req.body;

  if (!admin) {
    return res.status(403).json({ message: "Not allowed" });
  }

  try {
    await pool.query("DELETE FROM bookings WHERE id = ?", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/admins", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, username FROM users WHERE admin = 1"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
