// src/App.tsx
import { useState } from 'react';
import FormularioEstudiante from './components/FormularioEstudiante';
import ListaEstudiantes from './components/ListaEstudiantes';
import { type Estudiante } from './types/estudiantes';
import './App.css';

function App() {
  // Arreglo de estudiantes
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>([]);

  // Función para agregar estudiante
  const agregarEstudiante = (nuevoEstudiante: Estudiante) => {
    setEstudiantes([...estudiantes, nuevoEstudiante]);
  };

  // Función para eliminar estudiante usando filter
  const eliminarEstudiante = (id: number) => {
    const filtrados = estudiantes.filter((estudiante) => estudiante.id !== id);
    setEstudiantes(filtrados);
  };

  return (
    <div className="contenedor-principal">
      <h1>Registro de Talleres</h1>
      {/* Pasamos la función agregar */}
      <FormularioEstudiante onAgregar={agregarEstudiante} />
      {/* Pasamos el arreglo y la función eliminar */}
      <ListaEstudiantes estudiantes={estudiantes} onEliminar={eliminarEstudiante} />
    </div>
  );
}

export default App;