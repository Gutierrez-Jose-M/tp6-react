import React from 'react';
import './Card.css';

export default function Card({ titulo, descripcion, imagen, precio = 0, children }) {
  return (
    <div className="card-container">
      {imagen && <img src={imagen} alt={titulo} className="card-image" />}
      
      <h3 className="card-title">{titulo}</h3>
      
      <p className="card-description">{descripcion}</p>
      
      <p className="card-price">Precio: ${precio}</p>
      
      {/* children renderiza cualquier etiqueta o texto que pongamos entre <Card> y </Card> */}
      {children && <div className="card-extra-content">{children}</div>}
    </div>
  );
}