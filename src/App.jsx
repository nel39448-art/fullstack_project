import { useState, useEffect } from "react";
import Header from "./Componentes/Header";
import TaskInput from "./Componentes/TaskInput";
import TaskList from "./Componentes/TaskList";
import Footer from "./Componentes/Footer";
import EmptyState from "./Componentes/EmptyState";
import "./App.css";

function App() {
  // 1) CAMBIO IMPORTANTE
  // Quitamos los datos fake del frontend
  // Ahora las tareas vendrán del backend
  const [tasks, setTasks] = useState([]);

  /*
  // 2) CONEXIÓN CON BACKEND*/
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

  useEffect(() => {
    fetch(`${API_URL}/tasks`)
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) setTasks(data);
      })
      .catch((error) => {
        console.error("Error al obtener tareas:", error);
      });
  }, []);

  const addTask = (text) => {
    const newTask = {
      id: crypto.randomUUID(),
      text,
      completed: false
    };
    
    fetch(`${API_URL}/tasks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newTask),
    })
      .then((response) => response.json())
      .then((data) => {
        setTasks([...tasks, data]);
      })
      .catch((error) => console.error("Error al añadir tarea:", error));
  };

  const toggleTask = (id) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    fetch(`${API_URL}/tasks/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ completed: !task.completed }),
    })
      .then((response) => response.json())
      .then((updatedTask) => {
        setTasks(tasks.map(t => 
          t.id === id ? updatedTask : t
        ));
      })
      .catch((error) => console.error("Error al actualizar tarea:", error));
  };

  const deleteTask = (id) => {
    fetch(`${API_URL}/tasks/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        setTasks(tasks.filter(task => task.id !== id));
      })
      .catch((error) => console.error("Error al borrar tarea:", error));
  };

  const completedCount = tasks.filter(task => task.completed).length;

  return (
    <div className="app-container">
      <Header />
      <TaskInput onAddTask={addTask} />
      {tasks.length > 0 ? (
        <TaskList 
          tasks={tasks} 
          onToggleTask={toggleTask} 
          onDeleteTask={deleteTask} 
        />
      ) : (
        <EmptyState />
      )}
      <Footer 
        totalTasks={tasks.length} 
        completedTasks={completedCount} 
      />
    </div>
  );
}

export default App;
