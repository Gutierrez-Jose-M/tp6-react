import React, { useState } from 'react';
import './Contador.css';

export default function Contador() {
  const [count, setCount] = useState(0);

  const incrementar = () => setCount(count + 1);
  const decrementar = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };
  const resetear = () => setCount(0);

  return (
    <div className="contador-container">
      <h3 className="contador-titulo">Contador Interactivo</h3>
      
      <div className={`numero ${count > 0 ? 'verde' : 'rojo'}`}>
        {count}
      </div>

      <div className="botones-panel">
        <button 
          className="btn btn-restar" 
          onClick={decrementar} 
          disabled={count === 0}
        >
          -1
        </button>

        <button className="btn btn-reset" onClick={resetear}>
          Reset
        </button>

        <button className="btn btn-sumar" onClick={incrementar}>
          +1
        </button>
      </div>
    </div>
  );
}