import React from 'react';
import '../Compra/compra.css';

class Compra extends React.Component {
  render() {
    return (
      <div className="contenedor">
        <div className="ventana">
          <h2>
            <center>COMPRA</center>
          </h2>

          <div className="busqueda">
            <div className="formulario_cliente">
              <form>
                <label htmlFor="nombre">Cliente:</label>
                <input type="text" id="nombre" name="nombre" placeholder="Ingrese el nombre del cliente" />
                <input type="submit" value="Buscar" />
              </form>

              <div className="botones">
                <button type="button">Agregar Cliente</button>
              </div>
            </div>

            <div className="formulario_producto">
              <form>
                <label htmlFor="producto">Producto:</label>
                <input type="text" id="producto" name="producto" placeholder="Ingrese el nombre del producto" />
                <input type="submit" value="Buscar" />
              </form>

              <div className="botones">
                <button type="button">Agregar Producto</button>
              </div>
            </div>
          </div>

          <div className="tabla_producto">
            <table>
              <h2>PRODUCTO</h2>
              <tr>
                <th>Producto</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>IVA</th>
                <th>Total</th>
              </tr>
              <tr>
                <td><input type="text2" name="producto1" /></td>
                <td><input type="number" name="precio1" min="0" /></td>
                <td><input type="number" name="cantidad1" min="0" /></td>
                <td><input type="number" name="iva1" min="0" step="0.1" /></td>
                <td><input type="number" name="total1" readOnly /></td>
              </tr>

              {/* Resto de las filas de productos */}
              
            </table>
            <div className="botones">
              <button type="button" id="guardar">Guardar</button>
              <button type="button" id="registrar">Registrar</button>
            </div>
          </div>

          <div className="factura">
            <h2>Detalles de la Factura</h2>
            <table>
              <tr>
                <th>Tipo:</th>
                <td><input type="text2" id="tipo" name="tipo" readOnly /></td>
              </tr>
              <tr>
                <th>Subtotal:</th>
                <td><input type="number" id="subtotal" name="subtotal" min="0" readOnly /></td>
              </tr>
              <tr>
                <th>IVA:</th>
                <td><input type="number" id="iva" name="iva" min="0" readOnly /></td>
              </tr>
              <tr>
                <th>Total:</th>
                <td><input type="number" id="total" name="total" min="0" readOnly /></td>
              </tr>
            </table>
          </div>
        </div>
      </div>
    );
  }
}

export default Compra;
