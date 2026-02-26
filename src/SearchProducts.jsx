import React from 'react';
import SmartWatchImage from './assets/SmartWatch.png'
import CanonCameraImage from './assets/CanonCamera.png'
import LaptopImage from './assets/Laptop.png'
const SearchProducts = ({ searchQuery, onProductClick }) => {
  // This is dummy data. In a real application, you would fetch this from an API
  // based on the searchQuery prop.
  const dummySearchResults = [
    { id: 101, name: "Search Result 1 for " + searchQuery, price: "$25.00", image: SmartWatchImage, category: "Electronics" },
    { id: 102, name: "Search Result 2 for " + searchQuery, price: "$50.00", image: CanonCameraImage, category: "Books" },
    { id: 103, name: "Search Result 3 for " + searchQuery, price: "$75.00", image: LaptopImage, category: "Home" },
  ];

  const filteredProducts = searchQuery
    ? dummySearchResults.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="search-results-container p-5">
      <h2 className="text-2xl font-bold mb-5">Search Results for "{searchQuery}"</h2>
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="product-card bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => onProductClick(product)}
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-1">{product.name}</h3>
                <p className="text-gray-700 text-sm mb-2">{product.category}</p>
                <p className="text-blue-600 font-bold">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-600">No products found for "{searchQuery}".</p>
      )}
    </div>
  );
};

export default SearchProducts;