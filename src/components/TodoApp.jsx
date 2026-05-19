// src/components/TodoApp.jsx
import React, { useState } from 'react';
import './TodoApp.css';

export default function TodoApp() {
  // (a) useState para el input y useState para el array de tareas
  const [textoTarea, setTextoTarea] = useState('');
  const [tareas, setTareas] = useState([
    { id: 1, texto: 'Estudiar para el parcial de Base de Datos', completada: false },
    { id: 2, texto: 'Terminar el práctico 6 de React', completada: true }
  ]);

  // Manejador para agregar tareas
  const agregarTarea = (e) => {
    e.preventDefault();
    
    // (b) Validación básica: no permitir tareas vacías ni espacios locos
    if (!textoTarea.trim()) return;

    const nuevaTarea = {
      id: Date.now(), // ID único basado en el timestamp
      texto: textoTarea.trim(),
      completada: false
    };

    setTareas([...tareas, nuevaTarea]);
    setTextoTarea(''); // Limpiamos el input
  };

  // (c) Marcar como completada usando toggle y spread operator
  const toggleCompletada = (id) => {
    const tareasActualizadas = tareas.map(t => {
      if (t.id === id) {
        return { ...t, completada: !t.completada };
      }
      return t;
    });
    setTareas(tareasActualizadas);
  };

  // (d) Eliminar tarea usando .filter()
  const eliminarTarea = (id) => {
    const tareasFiltradas = tareas.filter(t => t.id !== id);
    setTareas(tareasFiltradas);
  };

  // (e) Contador de tareas pendientes calculado de forma dinámica en cada render
  const pendientes = tareas.filter(t => !t.completada).length;

  return (
    <div className="todo-container">
      <h3 className="todo-titulo">Gestor de Tareas</h3>
      
      {/* (e) Mostramos el contador dinámico de pendientes */}
      <div className="todo-contador">
        Tareas pendientes: {pendientes}
      </div>

      {/* (a) Formulario para agregar */}
      <form onSubmit={agregarTarea} className="todo-form">
        <input
          type="text"
          className="todo-input"
          placeholder="¿Qué vas a hacer hoy?"
          value={textoTarea}
          onChange={(e) => setTextoTarea(e.target.value)}
        />
        <button 
          type="submit" 
          className="todo-btn-add"
          disabled={!textoTarea.trim()} // (b) Botón deshabilitado si está vacío
        >
          Agregar
        </button>
      </form>

      {/* (f) Renderizado condicional si la lista está vacía */}
      {tareas.length === 0 ? (
        <p className="todo-vacio">🎉 ¡No hay tareas! Disfrutá tu tiempo libre.</p>
      ) : (
        <ul className="todo-list">
          {tareas.map(t => (
            <li key={t.id} className="todo-item">
              <div className="todo-item-izquierda" onClick={() => toggleCompletada(t.id)}>
                <input
                  type="checkbox"
                  className="todo-checkbox"
                  checked={t.completada}
                  onChange={() => {}} // Manejado por el click del contenedor
                />
                {/* Aplicamos la clase condicional para el tachado CSS */}
                <span className={`todo-texto ${t.completada ? 'completada' : ''}`}>
                  {t.texto}
                </span>
              </div>
              
              {/* (d) Botón eliminar */}
              <button 
                className="todo-btn-del" 
                onClick={() => eliminarTarea(t.id)}
                title="Eliminar tarea"
              >
                🗑️
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}