import React from 'react';
import { Link } from 'react-router-dom';
import '../Usuario/usuario.css';

class Usuario extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      usuarios: [],
      nombre: '',
      apellido: '',
      direccion: '',
      fechaNacimiento: '',
      telefono: '',
      correo: '',
      usuarioEditando: null,
    };
  }

  componentDidMount() {
    // Cargar usuarios del almacenamiento local al cargar el componente
    const usuarios = localStorage.getItem('usuarios');
    if (usuarios) {
      this.setState({ usuarios: JSON.parse(usuarios) });
    }
  }

  componentDidUpdate() {
    // Guardar usuarios en el almacenamiento local al actualizar el componente
    const { usuarios } = this.state;
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
  }

  handleChange = (event) => {
    this.setState({
      [event.target.name]: event.target.value
    });
  }

  agregarUsuario = () => {
    const { nombre, apellido, direccion, fechaNacimiento, telefono, correo, usuarioEditando } = this.state;
    if (nombre.trim() !== '' && apellido.trim() !== '' && direccion.trim() !== '' && fechaNacimiento.trim() !== '' && telefono.trim() !== '' && correo.trim() !== '') {
      if (usuarioEditando === null) {
        // Agregar nuevo usuario
        const nuevoUsuario = {
          nombre: nombre.trim(),
          apellido: apellido.trim(),
          direccion: direccion.trim(),
          fechaNacimiento: fechaNacimiento.trim(),
          telefono: telefono.trim(),
          correo: correo.trim()
        };
        this.setState((prevState) => ({
          usuarios: [...prevState.usuarios, nuevoUsuario],
          nombre: '',
          apellido: '',
          direccion: '',
          fechaNacimiento: '',
          telefono: '',
          correo: ''
        }));
      } else {
        // Editar usuario existente
        this.setState((prevState) => {
          const usuariosActualizados = [...prevState.usuarios];
          usuariosActualizados[usuarioEditando] = {
            nombre: nombre.trim(),
            apellido: apellido.trim(),
            direccion: direccion.trim(),
            fechaNacimiento: fechaNacimiento.trim(),
            telefono: telefono.trim(),
            correo: correo.trim()
          };
          return {
            usuarios: usuariosActualizados,
            nombre: '',
            apellido: '',
            direccion: '',
            fechaNacimiento: '',
            telefono: '',
            correo: '',
            usuarioEditando: null
          };
        });
      }
    }
  }

  editarUsuario = (index) => {
    const usuario = this.state.usuarios[index];
    this.setState({
      nombre: usuario.nombre,
      apellido: usuario.apellido,
      direccion: usuario.direccion,
      fechaNacimiento: usuario.fechaNacimiento,
      telefono: usuario.telefono,
      correo: usuario.correo,
      usuarioEditando: index
    });
  }

  eliminarUsuario = (index) => {
    this.setState((prevState) => {
      const usuariosActualizados = [...prevState.usuarios];
      usuariosActualizados.splice(index, 1);
      return {
        usuarios: usuariosActualizados
      };
    });
  }

  render() {
    const { usuarios, nombre, apellido, direccion, fechaNacimiento, telefono, correo } = this.state;
    return (
      <div className="ventana">
        <form id="usuario-formulario">
          <h2>
            <center>REGISTRO DE USUARIOS</center>
          </h2>
          <br />
          <label htmlFor="nombre">Nombre:</label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            placeholder="Ingrese el nombre"
            value={nombre}
            onChange={this.handleChange}
            required
          />

          <label htmlFor="apellido">Apellido:</label>
          <input
            type="text"
            id="apellido"
            name="apellido"
            placeholder="Ingrese el apellido"
            value={apellido}
            onChange={this.handleChange}
            required
          />

          <label htmlFor="direccion">Dirección:</label>
          <input
            type="text"
            id="direccion"
            name="direccion"
            placeholder="Ingrese la dirección"
            value={direccion}
            onChange={this.handleChange}
            required
          />

          <label htmlFor="fechaNacimiento">Fecha de Nacimiento:</label>
          <input
            type="date"
            id="fechaNacimiento"
            name="fechaNacimiento"
            placeholder="Ingrese la fecha de nacimiento"
            value={fechaNacimiento}
            onChange={this.handleChange}
            required
          />

          <label htmlFor="telefono">Teléfono:</label>
          <input
            type="tel"
            id="telefono"
            name="telefono"
            placeholder="Ingrese el teléfono"
            value={telefono}
            onChange={this.handleChange}
            required
          />

          <label htmlFor="correo">Correo:</label>
          <input
            type="email"
            id="correo"
            name="correo"
            placeholder="Ingrese el correo"
            value={correo}
            onChange={this.handleChange}
            required
          />

          <div className="botones">
            <button type="button" onClick={this.agregarUsuario}>
              {this.state.usuarioEditando !== null ? 'Editar' : 'Agregar'}
            </button>
          </div>
        </form>

        <div id="mostrar-contenido">
          <h2>
            <center>USUARIOS REGISTRADOS</center>
          </h2>
          <br />
          <table>
            <tbody>
              <tr>
                <td>
                  <strong>Nombre</strong>
                </td>
                <td>
                  <strong>Apellido</strong>
                </td>
                <td>
                  <strong>Dirección</strong>
                </td>
                <td>
                  <strong>Fecha de Nacimiento</strong>
                </td>
                <td>
                  <strong>Teléfono</strong>
                </td>
                <td>
                  <strong>Correo</strong>
                </td>
                <td className="celda"></td>
                <td className="celda"></td>
              </tr>
              {usuarios.map((usuario, index) => (
                <tr key={index}>
                  <td>
                    <span>{usuario.nombre}</span>
                  </td>
                  <td>
                    <span>{usuario.apellido}</span>
                  </td>
                  <td>
                    <span>{usuario.direccion}</span>
                  </td>
                  <td>
                    <span>{usuario.fechaNacimiento}</span>
                  </td>
                  <td>
                    <span>{usuario.telefono}</span>
                  </td>
                  <td>
                    <span>{usuario.correo}</span>
                  </td>
                  <td>
                    <button className="editar-boton" onClick={() => this.editarUsuario(index)}>
                      Editar
                    </button>
                  </td>
                  <td>
                    <button className="eliminar-boton" onClick={() => this.eliminarUsuario(index)}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="botones-navegacion">
          <Link to="/inicio">
            <button className="boton-atras">Atrás</button>
          </Link>
          <Link to="/producto">
            <button className="boton-siguiente">Siguiente</button>
          </Link>
        </div>
      </div>
    );
  }
}

export default Usuario;
