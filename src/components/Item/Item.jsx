import { useCartContext } from '../../context/CartContext/useCartContext';
import { Link } from 'react-router-dom';

export const Item = ({ id, name, title, price, description, children }) => {
  const { addToCart } = useCartContext();

  const handleAddToCart = () => {
    addToCart({ id, title: title || name, price, description });
  };

  return (
    <article className="product-item">
      <h2 className="product-title">{title || name}</h2>
      <p className="product-description">{description}</p>
      <p className="product-price">${price}</p>
      <button onClick={handleAddToCart}>Agregar al carrito</button>
      <Link to={`/detail/${id}`}>Ver detalle</Link>
      {children}
    </article>
  );
};