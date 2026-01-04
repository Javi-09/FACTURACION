import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Login/login.css';
import '../Login/login.jpg';

const Registro = () => {
  const navigate = useNavigate();
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [usuariosRegistrados, setUsuariosRegistrados] = useState([]);

  const handleNombreCompletoChange = (event) => {
    setNombreCompleto(event.target.value);
  };

  const handleCorreoChange = (event) => {
    setCorreo(event.target.value);
  };

  const handleContrasenaChange = (event) => {
    setContrasena(event.target.value);
  };

  const handleSubmitRegistro = (event) => {
    event.preventDefault();
    const nuevoUsuario = {
      nombreCompleto: nombreCompleto,
      correo: correo,
      contrasena: contrasena,
    };
    setUsuariosRegistrados([...usuariosRegistrados, nuevoUsuario]);
    console.log('Registro exitoso');
    setNombreCompleto('');
    setCorreo('');
    setContrasena('');
  };

  const handleIniciarSesionClick = () => {
    navigate('/login');
  };

  return (
    <div>
      <h1 className="titulo">SISTEMA DE FACTURACIÓN</h1>
      <div className="ContainerLogin">
        <div className="info"></div>
        <form className="form" onSubmit={handleSubmitRegistro}>
          <h2 className="titulo2">REGISTRARSE</h2>
          <div className="add">
            <input
              type="text1"
              className="write"
              placeholder="Nombre Completo"
              value={nombreCompleto}
              onChange={handleNombreCompletoChange}
            />
            <input
              type="email"
              className="write"
              placeholder="Correo"
              value={correo}
              onChange={handleCorreoChange}
            />
            <input
              type="password"
              className="write"
              placeholder="Contraseña"
              value={contrasena}
              onChange={handleContrasenaChange}
            />
            <input type="submit" value="Registrarse" className="button1" />
            <p>
              Al registrarte, aceptas nuestras Condiciones de uso y Política
              de privacidad.
            </p>
            <p>
              ¿Ya tienes una cuenta?{' '}
              <button type="button" className="link" onClick={handleIniciarSesionClick}>
                Iniciar Sesión
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Registro;
