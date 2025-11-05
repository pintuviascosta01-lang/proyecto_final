import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "31102007",
  database: "database_pintupro",
  port: 3306,
});

db.connect((err) => {
  if (err) console.log("Error al conectar a MySql", err);
  else console.log("conectado a MySql");
});

export default db;