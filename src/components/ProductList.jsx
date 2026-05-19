import React, { useState } from 'react';
import Card from './Card';
import './ProductList.css';


const ARRAY_PRODUCTOS = [
  { id: 1, nombre: "Auriculares Sony", precio: 155000, categoria: "Electronica", enStock: true, imagen: "https://http2.mlstatic.com/D_NQ_NP_932176-MLA99502277578_112025-O.webp" },
  { id: 2, nombre: "Remera de Algodon", precio: 12200, categoria: "Ropa", enStock: true, imagen: "https://http2.mlstatic.com/D_NQ_NP_742414-MLA107686213690_032026-O.webp" },
  { id: 3, nombre: "Teclado Mecanico", precio: 18900, categoria: "Electronica", enStock: false, imagen: "https://d1q3zw97enxzq2.cloudfront.net/images/K65_PLUS_WIRELESS_14_2.width-1000.format-webp.webp" },
  { id: 4, nombre: "Zapatillas Deportivas Nike", precio: 150000, categoria: "Ropa", enStock: true, imagen: "https://acdn-us.mitiendanube.com/stores/002/446/592/products/nike-air-zoom-deport2-4e5455f252a28332df17268402218090-1024-1024.webp" },
  { id: 5, nombre: "Lavaropas", precio: 820000, categoria: "Hogar", enStock: false, imagen: "https://acdn-us.mitiendanube.com/stores/003/309/006/products/lavarropas-bgh-inverter-6kg-a01851fe988ff580d017433735446964-1024-1024.webp" },
  { id: 6, nombre: "Lámpara de Escritorio LED", precio: 14100, categoria: "Hogar", enStock: true, imagen: "https://http2.mlstatic.com/D_Q_NP_714282-MLA94537133666_102025-B.jpg" }
];

export default function ProductList() {
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todas');
  const [soloEnStock, setSoloEnStock] = useState(false);

  const productosFiltrados = ARRAY_PRODUCTOS.filter(producto => {
    const pasaCategoria = categoriaSeleccionada === 'Todas' || producto.categoria === categoriaSeleccionada;
    
    const pasaStock = !soloEnStock || producto.enStock;
    
    return pasaCategoria && pasaStock;
  });

  return (
    <div className="list-container">
      
      <div className="filtros-panel">
        <div className="filtro-grupo">
          <label htmlFor="categoria">Categoría:</label>
          <select 
            id="categoria" 
            className="filtro-select"
            value={categoriaSeleccionada}
            onChange={(e) => setCategoriaSeleccionada(e.target.value)}
          >
            <option value="Todas">Todas</option>
            <option value="Electrónica">Electrónica</option>
            <option value="Ropa">Ropa</option>
            <option value="Hogar">Hogar</option>
          </select>
        </div>

        <div className="filtro-grupo">
          <input 
            type="checkbox" 
            id="stock" 
            className="filtro-checkbox"
            checked={soloEnStock}
            onChange={(e) => setSoloEnStock(e.target.checked)}
          />
          <label htmlFor="stock">Solo en stock</label>
        </div>
      </div>

      {productosFiltrados.length === 0 ? (
        <div className="no-productos">❌ No hay productos para los filtros seleccionados.</div>
      ) : (
        <div style={gridStyle}>
          {productosFiltrados.map(producto => (
            <Card
              key={producto.id} 
              titulo={producto.nombre}
              descripcion={`Categoría: ${producto.categoria}`}
              imagen={producto.imagen}
              precio={producto.precio}
            >
              <span style={{ 
                color: producto.enStock ? '#27ae60' : '#c0392b', 
                fontWeight: 'bold' 
              }}>
                {producto.enStock ? "● Disponible" : "✕ Sin Stock"}
              </span>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

const gridStyle = {
  display: 'flex',
  gap: '1.5rem',
  flexWrap: 'wrap',
  justifyContent: 'center'
};