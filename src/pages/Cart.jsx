import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import CartItem from '../components/CartItem';
import { formatPrice } from '../utils/formatPrice';

export default function Cart() {
  const { cart, total, clearCart, placeOrder } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [ordering, setOrdering] = useState(false);
  const [error, setError] = useState('');

  const handleCheckout = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setOrdering(true);
    setError('');
    try {
      const orderId = await placeOrder();
      if (orderId) {
        navigate('/orders', { state: { newOrder: true } });
      }
    } catch (err) {
      setError('Не удалось оформить заказ. Попробуйте ещё раз.');
      console.error(err);
    } finally {
      setOrdering(false);
    }
  };

  if (cart.length === 0) {
    return (
      <main className="page-center">
        <div className="empty-state">
          <span>🛒</span>
          <h2>Корзина пуста</h2>
          <p>Вы ещё ничего не добавили в корзину.</p>
          <Link to="/" className="btn btn-primary">Перейти в каталог</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <h1>Корзина</h1>
      <p className="cart-count">{cart.reduce((s, i) => s + i.quantity, 0)} товар(ов)</p>

      <div className="cart-layout">
        <div className="cart-items-list">
          {cart.map((item) => (
            <CartItem key={item.productId} item={item} />
          ))}
          <button className="btn btn-outline btn-sm" onClick={clearCart}>Очистить корзину</button>
        </div>

        <div className="cart-summary">
          <h3>Итого</h3>
          <div className="summary-row">
            <span>Подытог</span>
            <span>{formatPrice(total)}</span>
          </div>
          <div className="summary-row">
            <span>Доставка</span>
            <span className="free-shipping">БЕСПЛАТНО</span>
          </div>
          <div className="summary-row summary-total">
            <span>К оплате</span>
            <span>{formatPrice(total)}</span>
          </div>

          {error && <p className="error-msg">{error}</p>}

          <button
            className="btn btn-primary btn-full"
            onClick={handleCheckout}
            disabled={ordering}
          >
            {ordering
              ? 'Оформляем заказ...'
              : user
              ? 'Оформить заказ'
              : 'Войдите для оформления'}
          </button>

          {!user && (
            <p className="login-hint">
              <Link to="/login">Войдите</Link>, чтобы сохранить корзину и оформить заказ.
            </p>
          )}

          <Link to="/" className="btn btn-outline btn-full" style={{ marginTop: '0.75rem' }}>
            Продолжить покупки
          </Link>
        </div>
      </div>
    </main>
  );
}
