import React from 'react';
import { Link } from 'react-router-dom';
import '../Producto/producto.css';

class Producto extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      productos: [],
      nombre: '',
      precio: '',
      stock: '',
      categoria: '',
      productoEditando: null,
    };
  }

  componentDidMount() {
    // Cargar productos del almacenamiento local al cargar el componente
    const productos = localStorage.getItem('productos');
    if (productos) {
      this.setState({ productos: JSON.parse(productos) });
    }
  }

  componentDidUpdate() {
    // Guardar productos en el almacenamiento local al actualizar el componente
    const { productos } = this.state;
    localStorage.setItem('productos', JSON.stringify(productos));
  }

  handleChange = (event) => {
    this.setState({
      [event.target.name]: event.target.value,
    });
  }

  agregarProducto = () => {
    const { nombre, precio, stock, categoria, productoEditando } = this.state;
    if (nombre.trim() !== '' && precio.trim() !== '' && stock.trim() !== '' && categoria.trim() !== '') {
      if (productoEditando === null) {
        // Agregar nuevo producto
        const nuevoProducto = {
          nombre: nombre.trim(),
          precio: precio.trim(),
          stock: stock.trim(),
          categoria: categoria.trim(),
        };
        this.setState((prevState) => ({
          productos: [...prevState.productos, nuevoProducto],
          nombre: '',
          precio: '',
          stock: '',
          categoria: '',
        }));
      } else {
        // Editar producto existente
        this.setState((prevState) => {
          const productosActualizados = [...prevState.productos];
          productosActualizados[productoEditando] = {
            nombre: nombre.trim(),
            precio: precio.trim(),
            stock: stock.trim(),
            categoria: categoria.trim(),
          };
          return {
            productos: productosActualizados,
            nombre: '',
            precio: '',
            stock: '',
            categoria: '',
            productoEditando: null,
          };
        });
      }
    }
  }

  editarProducto = (index) => {
    const producto = this.state.productos[index];
    this.setState({
      nombre: producto.nombre,
      precio: producto.precio,
      stock: producto.stock,
      categoria: producto.categoria,
      productoEditando: index,
    });
  }

  eliminarProducto = (index) => {
    this.setState((prevState) => {
      const productosActualizados = [...prevState.productos];
      productosActualizados.splice(index, 1);
      return {
        productos: productosActualizados,
      };
    });
  }

  render() {
    const { productos, nombre, precio, stock, categoria } = this.state;
    return (
      <div className="ventana">
        <form id="producto-formulario">
          <h2>
            <center>REGISTRO DE PRODUCTOS</center>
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

          <label htmlFor="precio">Precio:</label>
          <input
            type="number"
            id="precio"
            name="precio"
            placeholder="Ingrese el precio"
            value={precio}
            onChange={this.handleChange}
            required
          />

          <label htmlFor="stock">Stock:</label>
          <input
            type="number"
            id="stock"
            name="stock"
            placeholder="Ingrese el stock"
            value={stock}
            onChange={this.handleChange}
            required
          />

          <label htmlFor="categoria">Categoría:</label>
          <input
            type="text"
            id="categoria"
            name="categoria"
            placeholder="Ingrese la categoría"
            value={categoria}
            onChange={this.handleChange}
            required
          />

          <div className="botones">
            <button type="button" onClick={this.agregarProducto}>
              {this.state.productoEditando !== null ? 'Editar' : 'Agregar'}
            </button>
          </div>
        </form>

        <div id="mostrar-contenido">
          <h2>
            <center>PRODUCTO INGRESADO</center>
          </h2>
          <br />
          <table>
            <tbody>
              <tr>
                <td>
                  <strong>Nombre</strong>
                </td>
                <td>
                  <strong>Precio</strong>
                </td>
                <td>
                  <strong>Stock</strong>
                </td>
                <td>
                  <strong>Categoría</strong>
                </td>
                <td className="celda"></td>
                <td className="celda"></td>
              </tr>
              {productos.map((producto, index) => (
                <tr key={index}>
                  <td>
                    <span>{producto.nombre}</span>
                  </td>
                  <td>
                    <span>{producto.precio}</span>
                  </td>
                  <td>
                    <span>{producto.stock}</span>
                  </td>
                  <td>
                    <span>{producto.categoria}</span>
                  </td>
                  <td>
                    <button className="editar-boton" onClick={() => this.editarProducto(index)}>
                      Editar
                    </button>
                  </td>
                  <td>
                    <button className="eliminar-boton" onClick={() => this.eliminarProducto(index)}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="botones-navegacion">
          <Link to="/usuario">
            <button className="boton-atras">Atrás</button>
          </Link>
          <Link to="/categoria">
            <button className="boton-siguiente">Siguiente</button>
          </Link>
        </div>
      </div>
    );
  }
}

export default Producto;
