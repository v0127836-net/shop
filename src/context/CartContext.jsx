import { createContext, useContext, useEffect, useReducer, useRef } from 'react';
import { doc, setDoc, getDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case 'SET_CART':
      return action.payload;

    case 'ADD_ITEM': {
      const exists = state.find((i) => i.productId === action.payload.productId);
      if (exists) {
        return state.map((i) =>
          i.productId === action.payload.productId
            ? { ...i, quantity: i.quantity + action.payload.quantity }
            : i
        );
      }
      return [...state, action.payload];
    }

    case 'INCREASE': {
      return state.map((i) =>
        i.productId === action.payload ? { ...i, quantity: i.quantity + 1 } : i
      );
    }

    case 'DECREASE': {
      return state
        .map((i) =>
          i.productId === action.payload ? { ...i, quantity: i.quantity - 1 } : i
        )
        .filter((i) => i.quantity > 0);
    }

    case 'REMOVE':
      return state.filter((i) => i.productId !== action.payload);

    case 'CLEAR':
      return [];

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const { user } = useAuth();
  // Track whether we've loaded from Firestore so we don't overwrite on first render
  const loadedRef = useRef(false);

  // Load cart from Firestore when user logs in
  useEffect(() => {
    if (!user) {
      loadedRef.current = false;
      return;
    }
    const cartRef = doc(db, 'users', user.uid, 'cart', 'items');
    getDoc(cartRef).then((snap) => {
      if (snap.exists()) {
        dispatch({ type: 'SET_CART', payload: snap.data().items || [] });
      }
      loadedRef.current = true;
    });
  }, [user]);

  // Sync cart to Firestore on every change (debounced via useEffect)
  useEffect(() => {
    if (!user || !loadedRef.current) return;
    const cartRef = doc(db, 'users', user.uid, 'cart', 'items');
    setDoc(cartRef, { items: cart });
  }, [cart, user]);

  const addItem = (product, quantity = 1) => {
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity,
      },
    });
  };

  const increase = (productId) => dispatch({ type: 'INCREASE', payload: productId });
  const decrease = (productId) => dispatch({ type: 'DECREASE', payload: productId });
  const remove = (productId) => dispatch({ type: 'REMOVE', payload: productId });
  const clearCart = () => dispatch({ type: 'CLEAR' });

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const itemCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  // Place order: write to Firestore orders collection, then clear cart
  const placeOrder = async () => {
    if (!user || cart.length === 0) return null;
    const ordersRef = collection(db, 'users', user.uid, 'orders');
    const orderDoc = await addDoc(ordersRef, {
      items: cart,
      total,
      createdAt: serverTimestamp(),
      status: 'Processing',
    });
    clearCart();
    // Clear Firestore cart after order
    await setDoc(doc(db, 'users', user.uid, 'cart', 'items'), { items: [] });
    return orderDoc.id;
  };

  return (
    <CartContext.Provider value={{ cart, addItem, increase, decrease, remove, clearCart, total, itemCount, placeOrder }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
