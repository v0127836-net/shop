export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">Gadjet Shop</span>
          <p>Ваш магазин новейших технологий и гаджетов.</p>
        </div>
        <div className="footer-links">
          <h4>Каталог</h4>
          <ul>
            <li>Смартфоны</li>
            <li>Наушники</li>
            <li>Смарт-часы</li>
            <li>Ноутбуки</li>
            <li>Аксессуары</li>
          </ul>
        </div>
        <div className="footer-links">
          <h4>Покупателям</h4>
          <ul>
            <li>Частые вопросы</li>
            <li>Условия доставки</li>
            <li>Возврат и обмен</li>
            <li>Связаться с нами</li>
          </ul>
        </div>
        <div className="footer-links">
          <h4>Контакты</h4>
          <ul>
            <li>📧 support@gadjetshop.kg</li>
            <li>📞 +996 (700) 123-456</li>
            <li>📍 г. Бишкек, ул. Чуй 101</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Gadjet Shop. Все права защищены.</p>
      </div>
    </footer>
  );
}
