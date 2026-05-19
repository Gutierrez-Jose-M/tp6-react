import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Contador from './components/Contador';
import ContactForm from './components/ContactForm';
import ProductList from './components/ProductList'; 
import TodoApp from './components/TodoApp';

function App() {
  return (
    <div style={appLayout}>
      <Header />

      <main style={mainContent}>
        
        <h2 id="seccion-contador" style={sectionTitle}>Contador Interactivo</h2>
        <Contador />
        
        <hr style={separador} />

        <div id="seccion-contacto">
          <ContactForm />
        </div>
        
        <hr style={separador} />

        <h2 id="seccion-productos" style={sectionTitle}>Nuestros Productos</h2>
        <ProductList />
        
        <hr style={separador} /> 
       
        <h2 style={sectionTitle}>Mi Lista de Tareas</h2>
        <TodoApp />
        
      </main>

      <Footer />
    </div>
  );
} 

const appLayout = {
  fontFamily: 'system-ui, sans-serif',
  backgroundColor: '#f9f9f9',
  minHeight: '100vh',
  paddingBottom: '80px'
};

const mainContent = {
  padding: '2rem max(20px, 5%)',
};

const sectionTitle = {
  textAlign: 'center',
  color: '#333',
  margin: '2rem 0'
};

const separador = {
  margin: '3rem 0',
  border: '0',
  borderTop: '1px solid #ddd'
};

export default App;