import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Firebase error codes → русский текст
function firebaseError(code) {
  const map = {
    'auth/user-not-found':      'Пользователь с таким email не найден.',
    'auth/wrong-password':      'Неверный пароль.',
    'auth/invalid-credential':  'Неверный email или пароль.',
    'auth/email-already-in-use':'Этот email уже зарегистрирован.',
    'auth/weak-password':       'Пароль должен содержать минимум 6 символов.',
    'auth/invalid-email':       'Некорректный адрес email.',
    'auth/too-many-requests':   'Слишком много попыток. Попробуйте позже.',
    'auth/network-request-failed': 'Ошибка сети. Проверьте интернет-соединение.',
  };
  return map[code] ?? 'Произошла ошибка. Попробуйте ещё раз.';
}

// ───── Форма входа ─────
function LoginForm({ onGoogle }) {
  const { signInWithEmail, resetPassword } = useAuth();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [showReset, setShowReset] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signInWithEmail(email, password);
    } catch (err) {
      setError(firebaseError(err.code));
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    if (!email) { setError('Введите email выше, затем нажмите сброс.'); return; }
    setError('');
    setLoading(true);
    try {
      await resetPassword(email);
      setResetSent(true);
      setShowReset(false);
    } catch (err) {
      setError(firebaseError(err.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      {resetSent && (
        <p className="auth-success">
          ✓ Письмо со сбросом пароля отправлено на {email}
        </p>
      )}

      <div className="auth-field">
        <label>Email</label>
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />
      </div>

      <div className="auth-field">
        <label>Пароль</label>
        <input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
        />
      </div>

      {error && <p className="auth-error">{error}</p>}

      <button className="btn btn-primary btn-full" type="submit" disabled={loading}>
        {loading ? 'Входим...' : 'Войти'}
      </button>

      <button
        type="button"
        className="forgot-link"
        onClick={showReset ? handleReset : () => setShowReset(true)}
      >
        {showReset ? `Отправить сброс на ${email || '...'}` : 'Забыли пароль?'}
      </button>

      <div className="auth-divider"><span>или</span></div>

      <button type="button" className="btn btn-google" onClick={onGoogle}>
        <GoogleIcon />
        Войти через Google
      </button>
    </form>
  );
}

// ───── Форма регистрации ─────
function RegisterForm({ onGoogle }) {
  const { signUpWithEmail } = useAuth();
  const [name, setName]         = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm]   = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirm) { setError('Пароли не совпадают.'); return; }
    if (password.length < 6)  { setError('Пароль должен содержать минимум 6 символов.'); return; }
    setLoading(true);
    try {
      await signUpWithEmail(email, password, name.trim());
    } catch (err) {
      setError(firebaseError(err.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <div className="auth-field">
        <label>Имя</label>
        <input
          type="text"
          placeholder="Ваше имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          autoComplete="name"
        />
      </div>

      <div className="auth-field">
        <label>Email</label>
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />
      </div>

      <div className="auth-field">
        <label>Пароль</label>
        <input
          type="password"
          placeholder="Минимум 6 символов"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="new-password"
        />
      </div>

      <div className="auth-field">
        <label>Подтвердите пароль</label>
        <input
          type="password"
          placeholder="Повторите пароль"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          required
          autoComplete="new-password"
        />
      </div>

      {error && <p className="auth-error">{error}</p>}

      <button className="btn btn-primary btn-full" type="submit" disabled={loading}>
        {loading ? 'Регистрируем...' : 'Создать аккаунт'}
      </button>

      <div className="auth-divider"><span>или</span></div>

      <button type="button" className="btn btn-google" onClick={onGoogle}>
        <GoogleIcon />
        Зарегистрироваться через Google
      </button>
    </form>
  );
}

// ───── Google SVG Icon ─────
function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
    </svg>
  );
}

// ───── Главная страница Login ─────
export default function Login() {
  const { user, signInWithGoogle, loading } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('login'); // 'login' | 'register'

  useEffect(() => {
    if (user) navigate('/', { replace: true });
  }, [user, navigate]);

  if (loading) {
    return (
      <div className="loading-center">
        <div className="spinner" />
        <p>Загрузка...</p>
      </div>
    );
  }

  const handleGoogle = async () => {
    try { await signInWithGoogle(); }
    catch (err) { console.error(err); }
  };

  return (
    <main className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <span style={{ fontSize: '2.5rem' }}>⚡</span>
          <h1>Gadjet Shop</h1>
        </div>

        {/* Табы */}
        <div className="auth-tabs">
          <button
            className={`auth-tab ${tab === 'login' ? 'active' : ''}`}
            onClick={() => setTab('login')}
          >
            Войти
          </button>
          <button
            className={`auth-tab ${tab === 'register' ? 'active' : ''}`}
            onClick={() => setTab('register')}
          >
            Регистрация
          </button>
        </div>

        {tab === 'login'
          ? <LoginForm onGoogle={handleGoogle} />
          : <RegisterForm onGoogle={handleGoogle} />
        }

        <p className="login-note">
          Продолжая, вы соглашаетесь с условиями использования и политикой конфиденциальности.
        </p>
      </div>
    </main>
  );
}
