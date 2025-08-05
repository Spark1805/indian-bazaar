import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const PersistentCartContext = createContext();

export const usePersistentCart = () => {
  const context = useContext(PersistentCartContext);
  if (!context) {
    throw new Error('usePersistentCart must be used within PersistentCartProvider');
  }
  return context;
};

export const PersistentCartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [guestCartId, setGuestCartId] = useState(null);

  useEffect(() => {
    // Load cart from localStorage on component mount
    loadCartFromStorage();
    
    // Generate guest cart ID if not exists
    if (!localStorage.getItem('guestCartId')) {
      const guestId = 'guest_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('guestCartId', guestId);
      setGuestCartId(guestId);
    } else {
      setGuestCartId(localStorage.getItem('guestCartId'));
    }
  }, []);

  useEffect(() => {
    // Save cart to localStorage whenever cartItems change
    saveCartToStorage();
  }, [cartItems]);

  const loadCartFromStorage = () => {
    try {
      const savedCart = localStorage.getItem('persistentCart');
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        setCartItems(parsedCart.items || []);
      }
    } catch (error) {
      console.error('Error loading cart from storage:', error);
    }
  };

  const saveCartToStorage = () => {
    try {
      const cartData = {
        items: cartItems,
        lastUpdated: new Date().toISOString(),
        guestCartId: guestCartId
      };
      localStorage.setItem('persistentCart', JSON.stringify(cartData));
    } catch (error) {
      console.error('Error saving cart to storage:', error);
    }
  };

  const addToCart = (product, quantity = 1) => {
    setCartItems(prevItems => {
      const existingItemIndex = prevItems.findIndex(item => item._id === product._id);
      
      if (existingItemIndex > -1) {
        // Update quantity of existing item
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex].quantity += quantity;
        toast.success(`Updated ${product.name} quantity in cart`);
        return updatedItems;
      } else {
        // Add new item to cart
        const newItem = {
          ...product,
          quantity: quantity,
          addedAt: new Date().toISOString()
        };
        toast.success(`${product.name} added to cart`);
        return [...prevItems, newItem];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prevItems => {
      const updatedItems = prevItems.filter(item => item._id !== productId);
      toast.success('Item removed from cart');
      return updatedItems;
    });
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems(prevItems => {
      const updatedItems = prevItems.map(item =>
        item._id === productId ? { ...item, quantity: newQuantity } : item
      );
      return updatedItems;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    toast.success('Cart cleared');
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemsCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const mergeWithUserCart = (userCartItems) => {
    // Merge guest cart with user cart when user logs in
    const mergedItems = [...userCartItems];
    
    cartItems.forEach(guestItem => {
      const existingIndex = mergedItems.findIndex(item => item._id === guestItem._id);
      if (existingIndex > -1) {
        mergedItems[existingIndex].quantity += guestItem.quantity;
      } else {
        mergedItems.push(guestItem);
      }
    });

    setCartItems(mergedItems);
    return mergedItems;
  };

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount,
    mergeWithUserCart,
    guestCartId
  };

  return (
    <PersistentCartContext.Provider value={value}>
      {children}
    </PersistentCartContext.Provider>
  );
};