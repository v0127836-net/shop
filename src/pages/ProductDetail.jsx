import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';

function StarRating({ rating }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span className="stars-lg">
      {'★'.repeat(full)}{half ? '½' : ''}{'☆'.repeat(5 - full - (half ? 1 : 0))}
      <span className="rating-num"> {rating} / 5</span>
    </span>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <main className="page-center">
        <div className="empty-state">
          <span>😕</span>
          <p>Товар не найден.</p>
          <Link to="/" className="btn btn-primary">Вернуться в магазин</Link>
        </div>
      </main>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAdd = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <main className="detail-page">
      <button className="back-btn" onClick={() => navigate(-1)}>← Назад</button>

      <div className="detail-grid">
        <div className="detail-img-wrap">
          <img src={product.image} alt={product.name} className="detail-img" />
        </div>

        <div className="detail-info">
          <span className="product-category">{product.category}</span>
          <h1 className="detail-title">{product.name}</h1>
          <StarRating rating={product.rating} />
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p className="detail-description">{product.description}</p>

          <p className={`stock-badge ${product.stock > 0 ? 'in-stock' : 'out-stock'}`}>
            {product.stock > 0
              ? `✓ В наличии (осталось ${product.stock} шт.)`
              : '✕ Нет в наличии'}
          </p>

          {product.stock > 0 && (
            <div className="add-to-cart-row">
              <div className="qty-selector">
                <button className="qty-btn" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                <span className="qty-num">{qty}</span>
                <button className="qty-btn" onClick={() => setQty((q) => Math.min(product.stock, q + 1))}>+</button>
              </div>
              <button
                className={`btn btn-lg ${added ? 'btn-success' : 'btn-primary'}`}
                onClick={handleAdd}
              >
                {added ? '✓ Добавлено в корзину!' : '🛒 В корзину'}
              </button>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="related-section">
          <h2>Похожие товары</h2>
          <div className="products-grid">
            {related.map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="product-card">
                <div className="product-img-wrap">
                  <img src={p.image} alt={p.name} className="product-img" loading="lazy" />
                  <span className="product-category">{p.category}</span>
                </div>
                <div className="product-info">
                  <h3 className="product-name">{p.name}</h3>
                  <p className="product-price">{formatPrice(p.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
