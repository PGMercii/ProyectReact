import { useState } from "react";
import axios from "axios";
import Alert from "@/components/Alert";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [alert, setAlert] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setAlert({ message: "Todos los campos son obligatorios", type: "error" });
      return;
    }

    try {
      const res = await axios.post("/api/auth", { email, password });
      setAlert({ message: res.data.message, type: "success" });
      // localStorage.setItem("token", res.data.token);
      // router.push("/dashboard");
    } catch (err) {
      setAlert({ message: err.response?.data?.message || "Error desconocido", type: "error" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 w-full max-w-md"
        onSubmit={handleSubmit}
      >
        <h1 className="text-2xl font-bold mb-4 text-center">Iniciar Sesión</h1>

        {alert && <Alert message={alert.message} type={alert.type} />}

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">Correo electrónico</label>
          <input
            type="email"
            placeholder="admin@demo.com"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2">Contraseña</label>
          <input
            type="password"
            placeholder="123456"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="flex items-center justify-between">
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Iniciar Sesión
          </button>

          <Link href="/register" className="text-blue-500 text-sm">
            ¿No tienes cuenta?
          </Link>
        </div>
      </form>
    </div>
  );
}
