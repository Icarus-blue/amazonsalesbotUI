import React, { useState } from 'react';
import { Search, Package, Loader2, ExternalLink, Star } from 'lucide-react';
import { useApi } from '../hooks/useApi';
import { apiClient } from '../utils/api';
import { ProductSearchResult } from '../types';

const ProductSearch: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { loading, error, data, execute } = useApi<ProductSearchResult>();

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    try {
      await execute(() => apiClient.searchProducts(searchQuery));
    } catch (err) {
      console.error('Search failed:', err);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  // Mock products for demonstration (replace when PAAPI is integrated)
  const mockProducts = [
    {
      title: "Wireless Bluetooth Headphones",
      price: "$79.99",
      rating: 4.5,
      reviews: 1234,
      image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=300",
      link: "#",
    },
    {
      title: "Smart Watch Fitness Tracker",
      price: "$149.99",
      rating: 4.3,
      reviews: 892,
      image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=300",
      link: "#",
    },
    {
      title: "Portable Phone Charger",
      price: "$29.99",
      rating: 4.7,
      reviews: 567,
      image: "https://images.pexels.com/photos/4316/smartphone-phone-battery-technology.jpg?auto=compress&cs=tinysrgb&w=300",
      link: "#",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-6 text-white">
        <div className="flex items-center mb-4">
          <Package className="mr-3" size={32} />
          <div>
            <h1 className="text-2xl font-bold">Amazon Product Search</h1>
            <p className="text-green-100">Find the best products with AI-powered recommendations</p>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Search Products</h2>
        
        <div className="space-y-4">
          <div className="flex space-x-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Search for products on Amazon..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                disabled={loading}
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={loading || !searchQuery.trim()}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 flex items-center space-x-2"
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  <span>Searching...</span>
                </>
              ) : (
                <>
                  <Search size={20} />
                  <span>Search</span>
                </>
              )}
            </button>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}
        </div>
      </div>

      {/* Integration Notice */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
        <div className="flex items-start space-x-3">
          <Package className="text-yellow-600 mt-1" size={20} />
          <div>
            <h3 className="font-semibold text-yellow-800 mb-1">Amazon PAAPI Integration Required</h3>
            <p className="text-yellow-700 text-sm leading-relaxed">
              The backend has a placeholder for Amazon product search. To enable real product search, 
              integrate Amazon's Product Advertising API (PAAPI) in your backend code. Below is a preview 
              of how results will be displayed once integrated.
            </p>
          </div>
        </div>
      </div>

      {/* Mock Results (for demonstration) */}
      {searchQuery && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Search Results for "{searchQuery}" (Demo)
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockProducts.map((product, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {product.title}
                  </h3>
                  
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="flex items-center">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className={
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      {product.rating} ({product.reviews.toLocaleString()})
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-green-600">
                      {product.price}
                    </span>
                    <button className="flex items-center space-x-1 px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm">
                      <ExternalLink size={14} />
                      <span>View</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductSearch;