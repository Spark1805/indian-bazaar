import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setCartItems([]);
    }
  }, [user]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/cart', {
        credentials: 'include',
      });
      if (response.ok) {
        const data = await response.json();
        setCartItems(data.items || []);
      }
    } catch (error) {
      console.error('Failed to fetch cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      const response = await fetch('/api/cart/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productId, quantity }),
        credentials: 'include',
      });

      if (response.ok) {
        await fetchCart();
        toast.success('Product added to cart!');
        return { success: true };
      } else {
        const data = await response.json();
        toast.error(data.message || 'Failed to add to cart');
        return { success: false };
      }
    } catch (error) {
      toast.error('Network error occurred');
      return { success: false };
    }
  };

  const updateQuantity = async (productId, quantity) => {
    try {
      const response = await fetch('/api/cart/update', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productId, quantity }),
        credentials: 'include',
      });

      if (response.ok) {
        await fetchCart();
        toast.success('Cart updated!');
      } else {
        toast.error('Failed to update cart');
      }
    } catch (error) {
      toast.error('Network error occurred');
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const response = await fetch('/api/cart/remove', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productId }),
        credentials: 'include',
      });

      if (response.ok) {
        await fetchCart();
        toast.success('Product removed from cart!');
      } else {
        toast.error('Failed to remove from cart');
      }
    } catch (error) {
      toast.error('Network error occurred');
    }
  };

  const clearCart = async () => {
    try {
      const response = await fetch('/api/cart/clear', {
        method: 'DELETE',
        credentials: 'include',
      });

      if (response.ok) {
        setCartItems([]);
        toast.success('Cart cleared!');
      } else {
        toast.error('Failed to clear cart');
      }
    } catch (error) {
      toast.error('Network error occurred');
    }
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemsCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const handlePaymentSuccess = (paymentData) => {
    // Create order with tracking details
    const orderDetails = {
      orderId: 'ORD' + Date.now(),
      transactionId: paymentData.transactionId,
      amount: paymentData.amount,
      paymentMethod: paymentData.method,
      status: 'Order Confirmed',
      trackingSteps: [
        { status: 'Order Placed', timestamp: new Date(), completed: true },
        { status: 'Payment Confirmed', timestamp: new Date(), completed: true },
        { status: 'Order Processing', timestamp: null, completed: false },
        { status: 'Shipped', timestamp: null, completed: false },
        { status: 'Out for Delivery', timestamp: null, completed: false },
        { status: 'Delivered', timestamp: null, completed: false }
      ],
      items: cartItems.map(item => ({
        productId: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      }))
    };
    
    // Store order details in localStorage for tracking
    const existingOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
    existingOrders.push(orderDetails);
    localStorage.setItem('userOrders', JSON.stringify(existingOrders));
    
    // Also add to order history
    const orderHistory = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    orderHistory.push({
      _id: orderDetails.orderId,
      items: orderDetails.items,
      total: orderDetails.amount,
      status: 'processing',
      createdAt: new Date().toISOString()
    });
    localStorage.setItem('orderHistory', JSON.stringify(orderHistory));
    
    toast.success(`Order placed successfully! Order ID: ${orderDetails.orderId}`);
    clearCart();
    setShowCheckout(false);
  };

  const value = {
    cartItems,
    loading,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getCartTotal,
    getCartItemsCount,
    handlePaymentSuccess,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};