// src/components/ContactForm.jsx
import React, { useState } from 'react';
import './ContactForm.css';

export default function ContactForm() {
  // (a) Estados para controlar cada campo por separado
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');

  // (b) Manejador del envío del formulario
  const manejarEnvio = (e) => {
    e.preventDefault(); // Evita que la página se recargue
    
    // Mostramos los datos consolidados en la consola
    console.log('--- Formulario Enviado ---');
    console.log({ nombre, email, mensaje });
    
    // Opcional: Limpiar el formulario tras enviar
    alert('¡Formulario enviado con éxito! Revisá la consola del navegador.');
    setNombre('');
    setEmail('');
    setMensaje('');
  };

  // (d) Validación básica: Verifica si alguno de los campos recortados (sin espacios vacíos) está en blanco
  const formularioInvalido = !nombre.trim() || !email.trim() || !mensaje.trim();

  return (
    <div className="form-container">
      <h3 className="form-titulo">Formulario de Contacto</h3>
      
      <form onSubmit={manejarEnvio}>
        <div className="grupo-input">
          <label htmlFor="nombre">Nombre Completo</label>
          <input
            type="text"
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Juan Pérez"
          />
        </div>

        <div className="grupo-input">
          <label htmlFor="email">Correo Electrónico</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="juan@ejemplo.com"
          />
        </div>

        <div className="grupo-input">
          <label htmlFor="mensaje">Mensaje</label>
          <textarea
            id="mensaje"
            rows="4"
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            placeholder="Escribí tu consulta acá..."
          />
        </div>

        {/* (d) Botón deshabilitado condicionalmente */}
        <button 
          type="submit" 
          className="btn-enviar" 
          disabled={formularioInvalido}
        >
          Enviar Mensaje
        </button>
      </form>

      {/* (c) Vista previa en vivo */}
      <div className="preview-container">
        <h4>Vista previa en tiempo real</h4>
        <div className="preview-item">
          <strong>Nombre:</strong> {nombre || <span style={{color: '#94a3b8', fontStyle: 'italic'}}>Esperando entrada...</span>}
        </div>
        <div className="preview-item">
          <strong>Email:</strong> {email || <span style={{color: '#94a3b8', fontStyle: 'italic'}}>Esperando entrada...</span>}
        </div>
        <div className="preview-item">
          <strong>Mensaje:</strong> {mensaje || <span style={{color: '#94a3b8', fontStyle: 'italic'}}>Esperando entrada...</span>}
        </div>
      </div>
    </div>
  );
}