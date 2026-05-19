// src/components/Footer.jsx
import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={footerStyle}>
      <p>&copy; {currentYear} - Jose Gutierrez copyright.</p>
    </footer>
  );
}

const footerStyle = {
  backgroundColor: '#20232a',
  color: '#a8a8a8',
  textAlign: 'center',
  padding: '1rem',
  position: 'fixed',
  bottom: 0,
  width: '100%',
  left: 0
};