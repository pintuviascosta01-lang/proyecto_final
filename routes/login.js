import express from "express";
import db from "../models/db.js";
const router = express.Router();

router.post('/', (req, res) => {
  const { loginUser, loginPass } = req.body;
  if (!loginUser || !loginPass) {
    return res.status(400).json({ message: 'Usuario y contraseña requeridos' });
  }

  const sql = 'SELECT * FROM usuarios WHERE name_user = ? AND password_user = ?';
  db.query(sql, [loginUser, loginPass], (err, results) => {
    if (err) {
      console.error('Error al buscar usuario:', err);
      return res.status(500).json({ message: 'Error en el servidor' });
    }
    if (results.length === 0) {
      return res.status(401).json({ message: 'Usuario o contraseña incorrectos' });
    }
    
    console.log("Usuario autenticado");
    const user = results[0];
    

    req.session.user = {
      id: user.id,
      name_user: user.name_user,
      role: user.role || 'user'
    };
    
    res.json({
      success: true,
      user: {
        name_user: user.name_user,
        role: user.role || 'user'
      },
      message: 'Inicio de sesión exitoso'
    });
  });
});

export default router;
