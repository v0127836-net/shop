import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';

export default function CartItem({ item }) {
  const { increase, decrease, remove } = useCart();

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-img" />
      <div className="cart-item-info">
        <h4 className="cart-item-name">{item.name}</h4>
        <p className="cart-item-price">{formatPrice(item.price)} за шт.</p>
      </div>
      <div className="cart-item-controls">
        <button className="qty-btn" onClick={() => decrease(item.productId)}>−</button>
        <span className="qty-num">{item.quantity}</span>
        <button className="qty-btn" onClick={() => increase(item.productId)}>+</button>
      </div>
      <div className="cart-item-subtotal">
        {formatPrice(item.price * item.quantity)}
      </div>
      <button className="remove-btn" onClick={() => remove(item.productId)} title="Удалить">✕</button>
    </div>
  );
}
