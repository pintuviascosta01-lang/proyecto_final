import express from "express";
import db from "../models/db.js";
const router = express.Router();

router.get("/", (req, res) => {
  const sql = "SELECT * FROM usuarios;";
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error al obtener usuarios:", err);
      return res.status(500).json({ message: "Error en el servidor" });
    }
    res.json(result);
  });
});


router.get("/:id", (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM usuarios WHERE id = ?";
  db.query(sql, [id], (err, results) => {
    if (err) {
      console.error("Error al obtener datos de MySQL por ID:", err);
      return res.status(500).send("Error al obtener datos");
    }
    res.json(results[0]);
  });
});

router.get('/check-session', (req, res) => {
  if (req.session && req.session.user) {
    return res.json({
      isAuthenticated: true,
      user: req.session.user
    });
  }
  res.json({ isAuthenticated: false });
});


router.post('/logout', (req, res) => {
  if (req.session) {
    req.session.destroy(err => {
      if (err) {
        console.error('Error destruyendo sesión:', err);
        return res.status(500).json({ message: 'Error al cerrar sesión' });
      }
      res.json({ success: true });
    });
  } else {
    res.json({ success: true });
  }
});

export default router;
