import React from 'react';
import { Link } from 'react-router-dom';
import '../Categoria/categoria.css';

class Categoria extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      categorias: [],
      nombre: '',
      descripcion: '',
      categoriaEditando: null,
    };
  }

  componentDidMount() {
    // Cargar categorías del almacenamiento local al cargar el componente
    const categorias = localStorage.getItem('categorias');
    if (categorias) {
      this.setState({ categorias: JSON.parse(categorias) });
    }
  }

  componentDidUpdate() {
    // Guardar categorías en el almacenamiento local al actualizar el componente
    const { categorias } = this.state;
    localStorage.setItem('categorias', JSON.stringify(categorias));
  }

  handleChange = (event) => {
    this.setState({
      [event.target.name]: event.target.value
    });
  }

  agregarCategoria = () => {
    const { nombre, descripcion, categoriaEditando } = this.state;
    if (nombre.trim() !== '' && descripcion.trim() !== '') {
      if (categoriaEditando === null) {
        // Agregar nueva categoría
        const nuevaCategoria = {
          nombre: nombre.trim(),
          descripcion: descripcion.trim()
        };
        this.setState((prevState) => ({
          categorias: [...prevState.categorias, nuevaCategoria],
          nombre: '',
          descripcion: ''
        }));
      } else {
        // Editar categoría existente
        this.setState((prevState) => {
          const categoriasActualizadas = [...prevState.categorias];
          categoriasActualizadas[categoriaEditando] = {
            nombre: nombre.trim(),
            descripcion: descripcion.trim()
          };
          return {
            categorias: categoriasActualizadas,
            nombre: '',
            descripcion: '',
            categoriaEditando: null
          };
        });
      }
    }
  }

  editarCategoria = (index) => {
    const categoria = this.state.categorias[index];
    this.setState({
      nombre: categoria.nombre,
      descripcion: categoria.descripcion,
      categoriaEditando: index
    });
  }

  eliminarCategoria = (index) => {
    this.setState((prevState) => {
      const categoriasActualizadas = [...prevState.categorias];
      categoriasActualizadas.splice(index, 1);
      return {
        categorias: categoriasActualizadas
      };
    });
  }

  render() {
    const { categorias, nombre, descripcion } = this.state;
    return (
      <div className="ventana">
        <form id="categoria-formulario">
          <h2>
            <center>REGISTRO DE CATEGORÍAS</center>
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

          <label htmlFor="descripcion">Descripción:</label>
          <textarea
            id="descripcion"
            name="descripcion"
            placeholder="Ingrese la descripción"
            value={descripcion}
            onChange={this.handleChange}
            required
          ></textarea>

          <div className="botones">
            <button type="button" onClick={this.agregarCategoria}>
              {this.state.categoriaEditando !== null ? 'Editar' : 'Agregar'}
            </button>
          </div>
        </form>

        <div id="mostrar-contenido">
          <h2>
            <center>CONTENIDO INGRESADO</center>
          </h2>
          <br />
          <table>
            <tbody>
              <tr>
                <td>
                  <strong>Nombre</strong>
                </td>
                <td>
                  <strong>Descripción</strong>
                </td>
                <td className="celda"></td>
                <td className="celda"></td>
              </tr>
              {categorias.map((categoria, index) => (
                <tr key={index}>
                  <td>
                    <span>{categoria.nombre}</span>
                  </td>
                  <td>
                    <span>{categoria.descripcion}</span>
                  </td>
                  <td>
                    <button className="editar-boton" onClick={() => this.editarCategoria(index)}>
                      Editar
                    </button>
                  </td>
                  <td>
                    <button className="eliminar-boton" onClick={() => this.eliminarCategoria(index)}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="botones-navegacion">
          <Link to="/producto">
            <button className="boton-atras">Atrás</button>
          </Link>
          <Link to="/descuento">
            <button className="boton-siguiente">Siguiente</button>
          </Link>
        </div>
      </div>
    );
  }
}

export default Categoria;
