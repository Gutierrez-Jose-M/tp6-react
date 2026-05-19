// src/components/Header.jsx
import React from 'react';

export default function Header() {
  return (
    <header style={headerStyle}>
      <h1>Mi Aplicación React</h1>
      <nav>
        <ul style={navStyle}>
         <li><a href="#seccion-contador" style={linkStyle}>Contador</a></li>
         <li><a href="#seccion-contacto" style={linkStyle}>Contacto</a></li>
         <li><a href="#seccion-productos" style={linkStyle}>Productos</a></li>
        </ul>
      </nav>
    </header>
  );
}

const headerStyle = {
  backgroundColor: '#282c34',
  padding: '1rem 2rem',
  color: 'white',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
};

const navStyle = {
  listStyle: 'none',
  display: 'flex',
  gap: '1.5rem',
  margin: 0,
  padding: 0
};

const linkStyle = {
  color: '#61dafb',
  textDecoration: 'none',
  fontWeight: 'bold'
};