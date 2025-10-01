import { useState, useEffect } from "react";
import axios from "axios";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [alert, setAlert] = useState(null);

  // Cargar proyectos al iniciar
  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await axios.get("/api/projects");
      setProjects(res.data);
    } catch (error) {
      setAlert({ type: "error", message: "Error cargando proyectos" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setAlert({ type: "error", message: "El nombre del proyecto es obligatorio" });
      return;
    }

    try {
      const res = await axios.post("/api/projects", { name });
      setProjects([...projects, res.data]);
      setName("");
      setAlert({ type: "success", message: "Proyecto creado con éxito" });
    } catch (error) {
      setAlert({ type: "error", message: "Error creando proyecto" });
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Dashboard - Proyectos</h1>

      {alert && (
        <div
          className={`p-2 mb-4 rounded ${
            alert.type === "error" ? "bg-red-200 text-red-800" : "bg-green-200 text-green-800"
          }`}
        >
          {alert.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mb-6">
        <input
          type="text"
          placeholder="Nombre del proyecto"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border rounded p-2 mr-2 w-72"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Crear Proyecto
        </button>
      </form>

      <ul className="list-disc list-inside">
        {projects.length === 0 ? (
          <li>No hay proyectos aún</li>
        ) : (
          projects.map((project) => (
            <li key={project.id} className="mb-2">
              {project.name}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
