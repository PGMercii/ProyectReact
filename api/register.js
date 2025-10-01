

let users = []; // almacenamiento temporal en memoria

export default function handler(req, res) {
  if (req.method === "POST") {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Todos los campos son obligatorios" });
    }

    const existe = users.find((user) => user.email === email);
    if (existe) {
      return res.status(409).json({ message: "El usuario ya está registrado" });
    }

    users.push({ email, password });
    return res.status(201).json({ message: "Usuario registrado con éxito" });
  }

  res.setHeader("Allow", ["POST"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
