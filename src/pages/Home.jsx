import { useState, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

export default function Home({ searchQuery }) {
  const [activeCategory, setActiveCategory] = useState('Все');
  const [sortBy, setSortBy] = useState('default');

  const filtered = useMemo(() => {
    let list = [...products];
    if (activeCategory !== 'Все') {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <main className="home-page">
      {/* Hero banner */}
      <section className="hero">
        <div className="hero-content">
          <h1>Гаджеты нового поколения,<br />доставка по всему Кыргызстану ⚡</h1>
          <p>Смартфоны, наушники, смарт-часы, ноутбуки и многое другое.</p>
          <a href="#catalog" className="btn btn-primary btn-lg">Перейти в каталог</a>
        </div>
      </section>

      {/* Catalog */}
      <section id="catalog" className="catalog">
        <div className="catalog-header">
          <div className="category-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`cat-tab ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Сортировка: По умолчанию</option>
            <option value="price-asc">Цена: по возрастанию</option>
            <option value="price-desc">Цена: по убыванию</option>
            <option value="rating">По рейтингу</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <span>🔍</span>
            <p>Товары не найдены. Попробуйте другой запрос или категорию.</p>
          </div>
        ) : (
          <>
            <p className="results-count">Найдено товаров: {filtered.length}</p>
            <div className="products-grid">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
