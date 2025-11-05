import express from "express";
import cors from "cors";
import { fileURLToPath } from "url";
import { dirname } from "path";
import registerRoute from "./routes/register.js";
import loginRoute from "./routes/login.js";
import apiRoute from "./routes/user.js";
import proyectRoute from "./routes/proyect.js";
import session from 'express-session';


const __fileName = fileURLToPath(import.meta.url);
const __dirname = dirname(__fileName);

const router = express();
router.use(cors());
router.use(express.json());

router.use(express.urlencoded({ extended: true }));

router.use(session({
  secret: 'admin',
  resave: false,
  saveUninitialized: false
}));
router.use("/register", registerRoute);
router.use("/login", loginRoute);
router.use("/users", apiRoute);
router.use("/data", proyectRoute);

// Archivos estáticos después
router.use(express.static(__dirname + "/public"));

router.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/html/home.html");
});

router.get("/contact", (req, res) => {
  res.sendFile(__dirname + "/public/html/contacto.html");
});

router.get("/login", (req, res) => {
  res.sendFile(__dirname + "/public/html/login.html");
});

router.get("/mision", (req, res) => {
  res.sendFile(__dirname + "/public/html/mision.html");
});

router.get("/proyect", (req, res) => {
  res.sendFile(__dirname + "/public/html/proyectos.html");
});

router.get("/register", (req, res) => {
  res.sendFile(__dirname + "/public/html/register.html");
});

router.get("/services", (req, res) => {
  res.sendFile(__dirname + "/public/html/servicios.html");
});

router.get("/vision", (req, res) => {
  res.sendFile(__dirname + "/public/html/vision.html");
});

router.get('/profile', (req, res) => {
  res.sendFile(__dirname + '/public/html/profile.html');
});

router.listen(3000, () => {
  console.log("Servidor corriendo en el http://localhost:3000");
});
