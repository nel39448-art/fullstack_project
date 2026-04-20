// 5) Cargamos variables del archivo .env
require("dotenv").config();

// Importamos Express
const express = require("express");

// Importamos CORS
// Permite que el frontend (React) se comunique con el backend
const cors = require("cors");

const jwt = require("jsonwebtoken");

/* 6) Importamos Prisma Client y el adaptador para PostgreSQL
Prisma es la herramienta que conecta nuestro backend
con la base de datos.*/
const { PrismaClient } = require("@prisma/client");
const { Pool } = require("pg");
const { PrismaPg } = require("@prisma/adapter-pg");

// 7) Creamos el adaptador usando la URL de conexión
// Es la conexion real a PostgreSQL
const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString, ssl: { rejectUnauthorized: false } });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const SECRET_KEY = "mi_clave_secreta";

const app = express();
const PORT = 4000;

app.use(cors());
// Middleware para leer JSON del body
app.use(express.json());

// Ruta de prueba
app.get("/", (req: any, res: any) => {
  res.send("Backend is working!");
});

// 9) GET /tasks
// Obtiene todas las tareas desde la base de datos
app.get("/tasks", async (req: any, res: any) => {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { id: 'asc' }
    });
    res.json(tasks);
  } catch (error) {
    console.error("Error en GET /tasks:", error);
    res.status(500).json({ message: "Error al obtener tareas" });
  }
});

// POST /tasks
app.post("/tasks", async (req: any, res: any) => {
  console.log("POST /tasks fue llamado");
  try {
    const newTask = await prisma.task.create({
      data: {
        text: req.body.text,
        completed: req.body.completed || false,
      },
    });
    res.json(newTask);
  } catch (error) {
    console.error("Error en POST /tasks:", error);
    res.status(500).json({ message: "Error al crear tarea" });
  }
});

// 11) ADD PUT /tasks/:id & ADD DELETE
// Actualiza el estado completed de una tarea especifica
app.put("/tasks/:id", async (req: any, res: any) => {
  try {
    const taskId = Number(req.params.id);

    const updatedTask = await prisma.task.update({
      where: { id: taskId },
      data: {
        completed: req.body.completed,
      },
    });

    res.json(updatedTask);
  } catch (error) {
    console.error("Error en PUT /tasks/:id:", error);
    res.status(500).json({ message: "Error al actualizar tarea" });
  }
});

// DELETE /tasks/:id
// Elimina una tarea de la base de datos segun su ID
app.delete("/tasks/:id", async (req: any, res: any) => {
  try {
    const taskId = Number(req.params.id);

    await prisma.task.delete({
      where: { id: taskId },
    });

    res.json({ message: "Deleted" });
  } catch (error) {
    console.error("Error en DELETE /tasks/:id:", error);
    res.status(500).json({ message: "Error al eliminar tarea" });
  }
});

app.post("/login", (req: any, res: any) => {
  const { username, password } = req.body;
  if (username === "admin" && password === "1234") {
    const token = jwt.sign(
      { username: username },
      SECRET_KEY,
      { expiresIn: "1h" }
    );
    res.json({ token });
  } else {
    res.status(401).json({ message: "Credenciales inválidas" });
  }
});

const verifyToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Token requerido" });
  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(403).json({ message: "Token inválido" });
  }
};

app.get("/private", verifyToken, (req: any, res: any) => {
  res.json({ message: "Acceso permitido" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});