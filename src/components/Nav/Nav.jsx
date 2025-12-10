import { Link } from 'react-router-dom';
import { useCartContext } from '../../context/CartContext/useCartContext';
import { useAuthContext } from '../../context/AuthContext/useAuthContext';

export const Nav = () => {
  const { getTotalItems } = useCartContext();
  const { isAuthenticated } = useAuthContext();

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 20px', backgroundColor: '#f0f0f0' }}>
      <Link to="/">Logo / Inicio</Link>
      <div>
        <Link to="/cart" style={{ marginRight: '20px' }}>
          Carrito ({getTotalItems()})
        </Link>
        {isAuthenticated ? (
          <Link to="/admin">Admin</Link>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
};