import express from "express";
import db from "../models/db.js";
const router = express.Router();

router.get("/", (req, res) => {
  const sql = "SELECT * FROM proyectos;";
  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Internal Server Error" });
    }
    res.json(results);
  });
});

router.get("/id=:id", (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM proyectos WHERE id = ?";
  db.query(sql, [id], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Internal Server Error" });
    }
    res.json(results[0]);
  });
});

export default router;
