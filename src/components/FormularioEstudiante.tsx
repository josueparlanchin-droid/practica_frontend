// src/components/FormularioEstudiante.tsx
import { useState } from "react";
import { type Estudiante } from "../types/estudiantes";

interface Props {
  onAgregar: (estudiante: Estudiante) => void;
}

export default function FormularioEstudiante({ onAgregar }: Props) {
  // Estados para cada campo
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [edad, setEdad] = useState("");
  const [curso, setCurso] = useState("");
  const [comentario, setComentario] = useState("");
  const [telefono, setTelefono] = useState("");
  const [modalidad, setModalidad] = useState("presencial");
  const [error, setError] = useState("");

  const manejarEnvio = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Limpieza de espacios usando trim()
    const nombreLimpio = nombre.trim();
    const correoLimpio = correo.trim();
    const comentarioLimpio = comentario.trim();
    const telefonoLimpio = telefono.trim();

    // Validaciones seguras
    if (nombreLimpio.length < 5) {
      setError("El nombre debe tener mínimo 5 caracteres.");
      return;
    }
    if (!correoLimpio.includes("@") || !correoLimpio.includes(".")) {
      setError("Ingresa un correo electrónico válido.");
      return;
    }
    if (Number(edad) < 17) {
      setError("La edad debe ser mayor o igual a 17 años.");
      return;
    }
    if (curso === "") {
      setError("Debes seleccionar un curso.");
      return;
    }
    if (comentarioLimpio.length < 10) {
      setError("El comentario debe tener mínimo 10 caracteres.");
      return;
    }
    
    // Validación de número chileno (opcional +56, empieza con 9 y tiene 8 dígitos más)
    const regexTelefonoChileno = /^(\+?56)?9\d{8}$/;
    if (!regexTelefonoChileno.test(telefonoLimpio)) {
      setError("Ingresa un teléfono chileno válido (Ej: +56912345678 o 912345678).");
      return;
    }

    // Si pasa todas las validaciones, limpiamos el error
    setError("");

    // Armamos el objeto estudiante
    const nuevoEstudiante: Estudiante = {
      id: Date.now(),
      nombre: nombreLimpio,
      correo: correoLimpio,
      edad: Number(edad),
      curso: curso,
      comentario: comentarioLimpio,
      telefono: telefonoLimpio,
      modalidad: modalidad
    };

    // Lo enviamos a App.tsx
    onAgregar(nuevoEstudiante);

    // Reseteamos el formulario
    setNombre("");
    setCorreo("");
    setEdad("");
    setCurso("");
    setComentario("");
    setTelefono("");
    setModalidad("presencial");
  };

  return (
    <form onSubmit={manejarEnvio} className="formulario">
      {error && <p className="mensaje-error">{error}</p>}
      
      <div className="grupo-input">
        <label>Nombre:</label>
        <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} />
      </div>

      <div className="grupo-input">
        <label>Correo:</label>
        <input type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} />
      </div>

      <div className="grupo-input">
        <label>Edad:</label>
        <input type="number" value={edad} onChange={(e) => setEdad(e.target.value)} />
      </div>

      <div className="grupo-input">
        <label>Teléfono:</label>
        <input type="text" value={telefono} onChange={(e) => setTelefono(e.target.value)} placeholder="+569..." />
      </div>

      <div className="grupo-input">
        <label>Curso:</label>
        <select value={curso} onChange={(e) => setCurso(e.target.value)}>
          <option value="">Seleccione un curso</option>
          <option value="React">React</option>
          <option value="JavaScript">JavaScript</option>
          <option value="HTML">HTML</option>
        </select>
      </div>

      <div className="grupo-input">
        <label>Modalidad:</label>
        <select value={modalidad} onChange={(e) => setModalidad(e.target.value)}>
          <option value="presencial">Presencial</option>
          <option value="online">Online</option>
        </select>
      </div>

      <div className="grupo-input">
        <label>Comentarios:</label>
        <textarea value={comentario} onChange={(e) => setComentario(e.target.value)} />
      </div>

      <button type="submit">Registrar Estudiante</button>
    </form>
  );
}