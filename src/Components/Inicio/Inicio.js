import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../Inicio/inicio.css';
import inicioBackground from '../Inicio/inicio.jpeg';

const Inicio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header" style={{ backgroundImage: `url(${inicioBackground})` }}>
      <div className="container">
        <div className="btn-menu">
          <label htmlFor="btn-menu" onClick={handleMenuToggle}>
            ☰
          </label>
        </div>
        <div className="logo">
          <h1>SISTEMA DE FACTURACIÓN</h1>
        </div>
      </div>
      {isMenuOpen && (
        <React.Fragment>
          <div className="capa"></div>
          <input type="checkbox" id="btn-menu" checked={isMenuOpen} />
          <div className="container-menu">
            <div className="cont-menu">
              <nav>
                <Link to="/usuario">USUARIOS</Link>
                <Link to="/producto">PRODUCTOS</Link>
                <Link to="/categoria">CATEGORÍAS</Link>
                <Link to="/descuento">DESCUENTOS</Link>
                <Link to="/compra">FACTURAS</Link>
              </nav>
              <label htmlFor="btn-menu" onClick={handleMenuToggle}>
                ✖️
              </label>
            </div>
          </div>
        </React.Fragment>
      )}
    </header>
  );
};

export default Inicio;
