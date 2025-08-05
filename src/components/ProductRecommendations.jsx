import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const ProductRecommendations = ({ currentProduct, products, type = 'related' }) => {
  const [recommendations, setRecommendations] = useState([]);
  const { addToCart } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    if (currentProduct && products.length > 0) {
      let recommended = [];

      if (type === 'related') {
        // Find products in the same category
        recommended = products
          .filter(p => p._id !== currentProduct._id && p.category === currentProduct.category)
          .slice(0, 4);
      } else if (type === 'frequently-bought') {
        // Simulate frequently bought together (in real app, this would be based on purchase data)
        recommended = products
          .filter(p => p._id !== currentProduct._id)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3);
      } else if (type === 'you-may-like') {
        // Based on browsing history or similar price range
        const priceRange = currentProduct.price * 0.3;
        recommended = products
          .filter(p => 
            p._id !== currentProduct._id && 
            Math.abs(p.price - currentProduct.price) <= priceRange
          )
          .sort((a, b) => (b.rating || 0) - (a.rating || 0))
          .slice(0, 4);
      }

      setRecommendations(recommended);
    }
  }, [currentProduct, products, type]);

  const handleAddToCart = async (productId) => {
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }
    await addToCart(productId, 1);
  };

  const getTitle = () => {
    switch (type) {
      case 'related':
        return 'Related Products';
      case 'frequently-bought':
        return 'Frequently Bought Together';
      case 'you-may-like':
        return 'You May Also Like';
      default:
        return 'Recommended Products';
    }
  };

  if (recommendations.length === 0) return null;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <h3 className="text-xl font-bold text-gray-900 mb-6">{getTitle()}</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {recommendations.map((product) => (
          <div key={product._id} className="group">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <Link to={`/products/${product._id}`}>
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2">
                    <button className="p-2 bg-white rounded-full shadow-md hover:bg-red-50 transition-colors">
                      <Heart className="h-4 w-4 text-gray-400 hover:text-red-500" />
                    </button>
                  </div>
                </div>
              </Link>

              <div className="p-4">
                <Link to={`/products/${product._id}`}>
                  <h4 className="font-semibold text-gray-900 mb-2 hover:text-orange-600 transition-colors line-clamp-2">
                    {product.name}
                  </h4>
                </Link>

                <div className="flex items-center mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${
                          i < Math.floor(product.rating || 4)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500 ml-1">({product.reviews?.length || 0})</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-orange-600">
                      ₹{product.price.toLocaleString()}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">
                        ₹{product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => handleAddToCart(product._id)}
                  disabled={product.stock === 0}
                  className={`w-full mt-3 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg transition-colors ${
                    product.stock === 0
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span className="text-sm">
                    {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductRecommendations;