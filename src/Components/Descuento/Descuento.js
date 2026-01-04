import React, { useState } from "react";
import "../Descuento/descuento.css";

function Descuento() {
  const [productos, setProductos] = useState([]);
  const [producto, setProducto] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [categoria, setCategoria] = useState("");

  const handleAgregar = () => {
    const nuevoProducto = {
      producto: producto,
      precio: precio,
      stock: stock,
      categoria: categoria
    };
    setProductos([...productos, nuevoProducto]);
    setProducto("");
    setPrecio("");
    setStock("");
    setCategoria("");
  };

  const handleEditar = (index) => {
    // Aquí puedes implementar la lógica para editar un producto específico en la tabla
  };

  const handleEliminar = (index) => {
    const nuevosProductos = [...productos];
    nuevosProductos.splice(index, 1);
    setProductos(nuevosProductos);
  };

  return (
    <div className="ventana">
      <form id="descuento-formulario">
        <h2>
          <center>DESCUENTOS</center>
        </h2>
        <br />
        <label htmlFor="producto">Producto:</label>
        <input
          type="text"
          id="producto"
          name="producto"
          placeholder="Ingrese el producto"
          value={producto}
          onChange={(e) => setProducto(e.target.value)}
          required
        />
        <label htmlFor="precio">Precio:</label>
        <input
          type="number"
          id="precio"
          name="precio"
          placeholder="Ingrese el precio"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
          required
        />
        <label htmlFor="stock">Stock:</label>
        <input
          type="number"
          id="stock"
          name="stock"
          placeholder="Ingrese el Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          required
        />
        <label htmlFor="categoria">Categoria:</label>
        <input
          type="text"
          id="categoria"
          name="categoria"
          placeholder="Ingrese la categoria"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          required
        />

        <div className="botones">
          <button type="button" onClick={handleAgregar}>
            Agregar
          </button>
        </div>
      </form>

      <div id="mostrar-contenido">
        <h2>
          <center>PRODUCTOS CON DESCUENTO</center>
        </h2>
        <br />
        <table>
          <tr>
            <td>
              <strong>Producto</strong>
            </td>
            <td>
              <strong>Precio</strong>
            </td>
            <td>
              <strong>Stock</strong>
            </td>
            <td>
              <strong>Categoria</strong>
            </td>
            <td className="celda"></td>
            <td className="celda"></td>
          </tr>
          {productos.map((producto, index) => (
            <tr key={index}>
              <td>{producto.producto}</td>
              <td>{producto.precio}</td>
              <td>{producto.stock}</td>
              <td>{producto.categoria}</td>
              <td>
                <button className="editar-boton" onClick={() => handleEditar(index)}>
                  Editar
                </button>
              </td>
              <td>
                <button className="eliminar-boton" onClick={() => handleEliminar(index)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </table>
      </div>
    </div>
  );
}

export default Descuento;
