import express from 'express';
import db from '../models/db.js';

const router = express.Router();

router.post('/', (req, res) => {
  console.log('Datos recibidos:', req.body);
  const { regUser, regPass } = req.body;
  const sql = "INSERT INTO usuarios (name_user,  password_user) VALUES (?, ?)";
  db.query(sql, [regUser, regPass], (err, result) => {
    if (err) {
      console.error('Error al registrar usuario:', err);
      return res.status(500).json({ message: 'Error en el servidor' });
    }
    console.log('Usuario registrado con éxito');
    res.status(201).json({ success: true, message: 'Usuario registrado' });
  });
});


export default router;
