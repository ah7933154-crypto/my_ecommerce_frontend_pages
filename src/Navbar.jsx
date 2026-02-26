import { Search, ShoppingCart, User, Heart, Bell, ChevronDown } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-blue-700 text-white text-xs py-1.5 text-center">
        Summer Sale! Get up to 30% off on selected items. &nbsp;
        <span className="underline cursor-pointer hover:text-blue-200 transition-colors">Shop now</span>
      </div>

      {/* Main navbar */}
      <div className="max-w-[1200px] mx-auto px-6 py-3 flex items-center gap-6">
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black text-lg shadow-md">
            B
          </div>
          <span className="text-blue-600 text-2xl font-black tracking-tight">Brand</span>
        </div>

        {/* Search bar */}
        <div className="flex-1 flex items-center border-2 border-gray-200 rounded-xl overflow-hidden hover:border-blue-400 transition-colors focus-within:border-blue-500 focus-within:shadow-md focus-within:shadow-blue-100">
          <div className="flex items-center gap-2 px-3 py-2.5 border-r border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors shrink-0">
            <span className="text-sm text-gray-500 font-medium">All Categories</span>
            <ChevronDown size={14} className="text-gray-400" />
          </div>
          <div className="relative flex-1 flex items-center">
            <input
              type="text"
              placeholder="Search products, brands and categories…"
              className="w-full px-4 py-2.5 text-sm outline-none bg-white text-gray-700 placeholder-gray-400"
              readOnly
            />
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 transition-colors px-5 py-2.5 text-white shrink-0">
            <Search size={18} />
          </button>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-5 shrink-0">
          <div className="flex flex-col items-center gap-0.5 cursor-pointer group">
            <div className="relative">
              <User size={22} className="text-gray-600 group-hover:text-blue-600 transition-colors" />
            </div>
            <span className="text-[10px] text-gray-500 group-hover:text-blue-600 transition-colors font-medium">Profile</span>
          </div>
          <div className="flex flex-col items-center gap-0.5 cursor-pointer group">
            <div className="relative">
              <Heart size={22} className="text-gray-600 group-hover:text-red-500 transition-colors" />
              <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold">3</span>
            </div>
            <span className="text-[10px] text-gray-500 group-hover:text-red-500 transition-colors font-medium">Wishlist</span>
          </div>
          <div className="flex flex-col items-center gap-0.5 cursor-pointer group">
            <div className="relative">
              <ShoppingCart size={22} className="text-gray-600 group-hover:text-blue-600 transition-colors" />
              <span className="absolute -top-1.5 -right-1.5 bg-blue-600 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold">5</span>
            </div>
            <span className="text-[10px] text-gray-500 group-hover:text-blue-600 transition-colors font-medium">Cart</span>
          </div>
        </div>
      </div>

      {/* Lower nav */}
      <div className="border-t border-gray-100 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 flex items-center gap-6 py-2 text-sm">
          <button className="flex items-center gap-2 font-semibold text-gray-700 hover:text-blue-600 transition-colors py-1">
            <div className="flex flex-col gap-0.5">
              <span className="block w-4 h-0.5 bg-current"></span>
              <span className="block w-4 h-0.5 bg-current"></span>
              <span className="block w-4 h-0.5 bg-current"></span>
            </div>
            All Categories
          </button>
          <div className="w-px h-4 bg-gray-200"></div>
          {["Hot Offers", "Gift Boxes", "Projects", "Menu Item"].map((item) => (
            <span key={item} className="text-gray-600 hover:text-blue-600 transition-colors cursor-pointer font-medium py-1 relative group">
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-200"></span>
            </span>
          ))}
          <select className="ml-auto text-gray-500 text-sm border-none outline-none bg-transparent cursor-pointer hover:text-blue-600 transition-colors">
            <option>Help</option>
            <option>Contact</option>
          </select>
          <select className="text-gray-500 text-sm border-none outline-none bg-transparent cursor-pointer">
            <option>English, USD</option>
            <option>Spanish, EUR</option>
          </select>
          <div className="flex items-center gap-1.5 text-gray-600 text-sm cursor-pointer hover:text-blue-600 transition-colors">
            <span>🇺🇸</span>
            <span className="font-medium">Ship to US</span>
            <ChevronDown size={12} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;