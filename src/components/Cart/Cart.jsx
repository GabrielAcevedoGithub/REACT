import { useCartContext } from '../../context/CartContext/useCartContext';
import { Link } from 'react-router-dom';

export const Cart = () => {
  const { cart, removeFromCart, clearCart, getTotalPrice } = useCartContext();

  if (cart.length === 0) {
    return (
      <main style={{ padding: '20px' }}>
        <h1>Carrito vacío</h1>
        <Link to="/">Volver a productos</Link>
      </main>
    );
  }

  return (
    <main style={{ padding: '20px' }}>
      <h1>Carrito</h1>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #ccc' }}>
            <th>Producto</th>
            <th>Precio</th>
            <th>Cantidad</th>
            <th>Subtotal</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {cart.map(item => (
            <tr key={item.id} style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}>
              <td>{item.title || item.name}</td>
              <td>${item.price}</td>
              <td>{item.quantity}</td>
              <td>${(item.price * item.quantity).toFixed(2)}</td>
              <td>
                <button onClick={() => removeFromCart(item.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>Total: ${getTotalPrice().toFixed(2)}</h3>
      <button onClick={clearCart} style={{ marginRight: '10px' }}>Vaciar carrito</button>
      <Link to="/">Seguir comprando</Link>
    </main>
  );
};
