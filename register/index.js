// pages/register/index.jsx
import { useState } from "react";
import axios from "axios";
import Alert from "@/components/Alert";
import Link from "next/link";

export default function Register() {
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
      const res = await axios.post("/api/register", { email, password });
      setAlert({ message: res.data.message, type: "success" });

      setEmail("");
      setPassword("");
    } catch (err) {
      setAlert({
        message: err.response?.data?.message || "Error desconocido",
        type: "error",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 w-full max-w-md"
        onSubmit={handleSubmit}
      >
        <h1 className="text-2xl font-bold mb-4 text-center">Crear Cuenta</h1>

        {alert && <Alert message={alert.message} type={alert.type} />}

        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Correo electrónico
          </label>
          <input
            type="email"
            placeholder="usuario@correo.com"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Contraseña
          </label>
          <input
            type="password"
            placeholder="********"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="flex items-center justify-between">
          <button
            type="submit"
            className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
          >
            Registrarse
          </button>

          <Link href="/login" className="text-blue-500 text-sm">
            ¿Ya tienes cuenta?
          </Link>
        </div>
      </form>
    </div>
  );
}
