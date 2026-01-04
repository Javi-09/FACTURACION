import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './Components/Login/Login';
import Registro from './Components/Registro/Registro';
import Inicio from './Components/Inicio/Inicio';
import Usuario from './Components/Usuario/Usuario';
import Producto from './Components/Producto/Producto';
import Categoria from './Components/Categoria/Categoria';
import Descuento from './Components/Descuento/Descuento';
import Compra from './Components/Compra/Compra';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/inicio" element={<Inicio />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/usuario" element={<Usuario />} />
        <Route path="/producto" element={<Producto />} />
        <Route path="/categoria" element={<Categoria />} />
        <Route path="/descuento" element={<Descuento />} />
        <Route path="/compra" element={<Compra />} />
      </Routes>
    </Router>
  );
};

export default App;




