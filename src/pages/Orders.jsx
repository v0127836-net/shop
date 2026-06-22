import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../utils/formatPrice';

function formatDate(ts) {
  if (!ts) return 'Обрабатывается...';
  const date = ts.toDate ? ts.toDate() : new Date(ts);
  return date.toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

const statusLabels = {
  Processing: 'В обработке',
  Delivered: 'Доставлен',
  Shipped: 'Отправлен',
  Cancelled: 'Отменён',
};

export default function Orders() {
  const { user } = useAuth();
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const newOrder = location.state?.newOrder;

  useEffect(() => {
    if (!user) return;
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const ordersRef = collection(db, 'users', user.uid, 'orders');
        const q = query(ordersRef, orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        setOrders(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (err) {
        console.error('Ошибка загрузки заказов:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user]);

  if (loading) {
    return (
      <div className="loading-center">
        <div className="spinner" />
        <p>Загрузка заказов...</p>
      </div>
    );
  }

  return (
    <main className="orders-page">
      <h1>Мои заказы</h1>

      {newOrder && (
        <div className="success-banner">
          🎉 Заказ успешно оформлен! Спасибо за покупку.
        </div>
      )}

      {orders.length === 0 ? (
        <div className="empty-state">
          <span>📦</span>
          <h2>Заказов пока нет</h2>
          <p>История ваших заказов появится здесь после первой покупки.</p>
          <Link to="/" className="btn btn-primary">Перейти в каталог</Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div>
                  <p className="order-id">Заказ #{order.id.slice(0, 8).toUpperCase()}</p>
                  <p className="order-date">{formatDate(order.createdAt)}</p>
                </div>
                <div className="order-meta">
                  <span className={`status-badge status-${order.status?.toLowerCase()}`}>
                    {statusLabels[order.status] ?? order.status}
                  </span>
                  <span className="order-total">{formatPrice(order.total)}</span>
                </div>
              </div>

              <div className="order-items">
                {order.items?.map((item, idx) => (
                  <div key={idx} className="order-item">
                    <img src={item.image} alt={item.name} className="order-item-img" />
                    <div className="order-item-info">
                      <p className="order-item-name">{item.name}</p>
                      <p className="order-item-price">
                        {formatPrice(item.price)} × {item.quantity}
                        <span> = {formatPrice(item.price * item.quantity)}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
