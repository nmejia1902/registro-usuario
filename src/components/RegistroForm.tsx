import { useState } from "react";

export default function RegistroForm() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const [errorAlert, setErrorAlert] = useState("");
  const [successAlert, setSuccessAlert] = useState("");

  const validarNombre = (nombre: string) =>
    nombre.trim().length >= 3;

  const validarCorreo = (correo: string) =>
    /\S+@\S+\.\S+/.test(correo);

  const validarPassword = (password: string) =>
    /^(?=.*[A-Z])(?=.*\d).{6,}$/.test(password);

  const formularioValido =
    validarNombre(nombre) &&
    validarCorreo(correo) &&
    validarPassword(password);

  const manejarEnvio = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formularioValido) {
      setSuccessAlert("");
      setErrorAlert("Por favor llena el formulario correctamente.");
      return;
    }

    setErrorAlert("");
    setSuccessAlert(`¡Registro exitoso! ¡Bienvenido, ${nombre}!`);

    setNombre("");
    setCorreo("");
    setPassword("");
  };

  return (
    <div className="max-w-md mx-auto p-6 pt-10">
      <h2 className="text-3xl font-bold text-center mb-6">Registro de Usuario</h2>

      {errorAlert && (
        <div className="bg-red-500 text-white p-3 text-center rounded mb-4">
          {errorAlert}
        </div>
      )}

      {successAlert && (
        <div className="bg-green-600 text-white p-3 text-center rounded mb-4">
          {successAlert}
        </div>
      )}

      <form
        onSubmit={manejarEnvio}
        className="bg-white shadow-xl rounded-lg p-6 space-y-4"
      >

        <div>
          <label className="block font-semibold mb-1">Nombre de usuario</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className={`w-full p-2 border rounded focus:outline-none 
              ${validarNombre(nombre) ? "border-green-500" : "border-red-500"}
            `}
            placeholder="Ej: Carlos123"
          />
          <p className="text-sm text-gray-600">Mínimo 3 caracteres.</p>
        </div>

        <div>
          <label className="block font-semibold mb-1">Correo electrónico</label>
          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            className={`w-full p-2 border rounded focus:outline-none 
              ${validarCorreo(correo) ? "border-green-500" : "border-red-500"}
            `}
            placeholder="correo@ejemplo.com"
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Contraseña</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`w-full p-2 border rounded focus:outline-none 
              ${validarPassword(password) ? "border-green-500" : "border-red-500"}
            `}
            placeholder="Ingresa tu contraseña"
          />
          <p className="text-sm text-gray-600">
            Mínimo 6 caracteres, 1 mayúscula y 1 número.
          </p>
        </div>

  
        <button
          type="submit"
          disabled={!formularioValido}
          className={`w-full p-3 rounded text-white font-semibold transition 
            ${
              formularioValido
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-gray-400 cursor-not-allowed"
            }
          `}
        >
          Registrar
        </button>
      </form>
    </div>
  );
}
