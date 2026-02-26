import { useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import Home from './Home';
import ProductDetail from './ProductDetail';
import { ProductListingListView, ProductListingGridView } from './ProductListing';
import CartPage from './CartPage';

function App() {
  const [page, setPage] = useState('home');

  const pages = {
    home: <Home />,
    listView: <ProductListingListView />,
    gridView: <ProductListingGridView />,
    productDetail: <ProductDetail />,
    cart: <CartPage />,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Dev nav */}
      <div className="bg-gray-900 text-white flex gap-2 px-6 py-2 text-xs sticky top-0 z-50">
        {Object.keys(pages).map((key) => (
          <button
            key={key}
            onClick={() => setPage(key)}
            className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${page === key ? 'bg-blue-500' : 'hover:bg-gray-700'}`}
          >
            {key}
          </button>
        ))}
      </div>
      <Navbar />
      <main>{pages[page]}</main>
      <Footer />
    </div>
  );
}

export default App;