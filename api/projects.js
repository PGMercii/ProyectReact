

let projects = [
  { id: 1, name: "Proyecto Demo 1" },
  { id: 2, name: "Proyecto Demo 2" },
];

export default function handler(req, res) {
  if (req.method === "GET") {
    // Retornar lista de proyectos
    return res.status(200).json(projects);
  }

  if (req.method === "POST") {
    const { name } = req.body;
    if (!name || name.trim() === "") {
      return res.status(400).json({ message: "El nombre del proyecto es obligatorio" });
    }
    const newProject = {
      id: projects.length + 1,
      name: name.trim(),
    };
    projects.push(newProject);
    return res.status(201).json(newProject);
  }

  res.setHeader("Allow", ["GET", "POST"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
