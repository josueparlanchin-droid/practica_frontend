// src/components/ListaEstudiantes.tsx
import { type Estudiante } from '../types/estudiantes';

interface Props {
  estudiantes: Estudiante[];
  onEliminar: (id: number) => void;
}

export default function ListaEstudiantes({ estudiantes, onEliminar }: Props) {
  return (
    <div className="lista-contenedor">
      <h2>Estudiantes Registrados</h2>
      {estudiantes.length === 0 ? (
        <p>No hay estudiantes registrados aún.</p>
      ) : (
        estudiantes.map((estudiante) => (
          <div key={estudiante.id} className="tarjeta-estudiante">
            <p><strong>Nombre:</strong> {estudiante.nombre}</p>
            <p><strong>Correo:</strong> {estudiante.correo}</p>
            <p><strong>Edad:</strong> {estudiante.edad}</p>
            <p><strong>Teléfono:</strong> {estudiante.telefono}</p>
            <p><strong>Curso:</strong> {estudiante.curso}</p>
            <p><strong>Modalidad:</strong> {estudiante.modalidad}</p>
            <p><strong>Comentario:</strong> {estudiante.comentario}</p>
            <button onClick={() => onEliminar(estudiante.id)}>Eliminar</button>
          </div>
        ))
      )}
    </div>
  );
}