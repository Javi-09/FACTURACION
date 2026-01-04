import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Login/login.css';
import '../Login/login.jpg';

const Login = () => {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');

  const handleUsuarioChange = (event) => {
    setUsuario(event.target.value);
  };

  const handleContrasenaChange = (event) => {
    setContrasena(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (usuario === 'admin' && contrasena === '12345') {
      console.log('Inicio de sesión exitoso');
      navigate('/inicio');
    } else {
      console.log('Nombre de usuario o contraseña incorrectos');
    }
  };

  const handleRegistroClick = () => {
    navigate('/registro');
  };

  return (
    <div>
      <h1 className="titulo">SISTEMA DE FACTURACIÓN</h1>
      <div className="ContainerLogin">
        <div className="info"></div>
        <form className="form" onSubmit={handleSubmit}>
          <h2 className="titulo2">BIENVENIDO</h2>
          <div className="add">
            <input
              type="text1"
              className="write"
              placeholder="Usuario"
              value={usuario}
              onChange={handleUsuarioChange}
            />
            <input
              type="password"
              className="write"
              placeholder="Contraseña"
              value={contrasena}
              onChange={handleContrasenaChange}
            />
            <input type="submit" value="Iniciar Sesión" className="button1" />
            <p>
              Al registrarte, aceptas nuestras Condiciones de uso y Política
              de privacidad.
            </p>
            <p>
              ¿No tienes una cuenta?{' '}
              <button className="link" onClick={handleRegistroClick}>
                Registrate
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
