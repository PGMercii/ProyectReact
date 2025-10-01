

export default function handler(req, res) {
  const { email, password } = req.body;

  if (req.method === "POST") {
    if (email === "admin@demo.com" && password === "123456") {
      return res.status(200).json({ message: "Login exitoso", token: "fake-jwt-token" });
    } else {
      return res.status(401).json({ message: "Credenciales incorrectas" });
    }
  }

  res.setHeader("Allow", ["POST"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
