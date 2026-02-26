import { Heart, Star, ChevronDown, ChevronUp, SlidersHorizontal, LayoutGrid, List, ChevronLeft, ChevronRight as ChevronRightIcon, X, Check, Shield, Truck } from 'lucide-react';
import canonCameraBlack from './assets/canon_camera_black.jpg'
import canonCamera from './assets/CanonCamera.png'
import electricKettle from './assets/electric_kettle.webp'
import goPro from './assets/GoPro.png'
import headset from './assets/headset.jpg'
import kitchenMixer from './assets/kitchenmixer.jpg'
import laptop from './assets/Laptop.png'
import pot from './assets/pot.jpg'
import smartWatchJpg from './assets/smart_watch.jpg'
import smartWatchPng from './assets/SmartWatch.png'
import headphone from './assets/Headphone.png'

/* ── Static Data ── */
const categories = ["Mobile accessory", "Electronics", "Smartphones", "Modern tech"];
const brands = ["Samsung", "Apple", "Huawei", "Poco", "Lenovo"];
const features = ["Metallic", "Plastic cover", "8GB Ram", "Super power", "Large Memory"];

const products = [
  { id: 1, name: "Canon Camera EOS 2000 Black 10x Zoom", price: 998.00, oldPrice: 1128.00, rating: 4, reviews: 54, orders: 86, shipping: "Free Shipping", badge: null, image: canonCameraBlack, color: "bg-red-50" },
  { id: 2, name: "GoPro HERO6 4K Action Camera Black", price: 998.00, oldPrice: 1128.00, rating: 4, reviews: 154, orders: 67, shipping: "Free Shipping", badge: "Best", image: goPro, color: "bg-slate-50" },
  { id: 3, name: "Laptop High Performance Slim", price: 998.00, oldPrice: 1128.00, rating: 4, reviews: 154, orders: 67, shipping: "Free Shipping", badge: null, image: laptop, color: "bg-indigo-50" },
  { id: 4, name: "Smart Watch Orange Edition", price: 998.00, oldPrice: 1128.00, rating: 4, reviews: 154, orders: 67, shipping: "Free Shipping", badge: null, image: smartWatchJpg, color: "bg-orange-50" },
  { id: 5, name: "Smart Watch Silver Pro", price: 998.00, oldPrice: 1129.00, rating: 4, reviews: 154, orders: 67, shipping: "Free Shipping", badge: null, image: smartWatchPng, color: "bg-gray-100" },
  { id: 6, name: "Wireless Headphones Premium", price: 998.00, oldPrice: 1129.00, rating: 4, reviews: 154, orders: 67, shipping: "Free Shipping", badge: null, image: headphone, color: "bg-white" },
];

const activeFilters = ["Samsung", "Apple", "Poco", "Metallic", "4 star", "3 star"];

/* ── Star Rating ── */
const StarRating = ({ rating, count }) => (
  <div className="flex items-center gap-1.5">
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={13} className={i < rating ? "text-amber-400 fill-amber-400" : "text-gray-200 fill-gray-200"} />
      ))}
    </div>
    <span className="text-xs text-gray-400">({count})</span>
  </div>
);

/* ── Sidebar Filter Section ── */
const FilterSection = ({ title, children, defaultOpen = true }) => (
  <div className="border-b border-gray-100 pb-4 mb-4">
    <div className="flex items-center justify-between mb-3 cursor-pointer group">
      <h4 className="text-sm font-bold text-gray-700 group-hover:text-blue-600 transition-colors">{title}</h4>
      <ChevronUp size={15} className="text-gray-400" />
    </div>
    {children}
  </div>
);

/* ── Product Card List ── */
const ProductCardList = ({ product }) => (
  <div className="bg-white border border-gray-200 rounded-2xl p-5 flex gap-5 hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group">
    <div className={`w-44 h-36 ${product.color} rounded-xl flex items-center justify-center shrink-0 overflow-hidden group-hover:scale-105 transition-transform`}>
      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
    </div>
    <div className="flex-1 min-w-0">
      <h3 className="font-bold text-gray-800 text-base mb-1.5 group-hover:text-blue-600 transition-colors">{product.name}</h3>
      <StarRating rating={product.rating} count={product.reviews} />
      <div className="flex items-center gap-3 mt-1 mb-2">
        <span className="text-xs text-gray-400">{product.orders} orders</span>
        <span className="text-xs text-green-500 font-bold flex items-center gap-1">
          <Truck size={11} /> {product.shipping}
        </span>
      </div>
      <p className="text-gray-500 text-xs leading-relaxed max-w-lg">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
      </p>
      <span className="text-blue-600 text-xs font-semibold cursor-pointer hover:underline mt-1 inline-block">View details</span>
    </div>
    <div className="flex flex-col items-end justify-between shrink-0">
      <button className="text-gray-300 hover:text-red-500 transition-colors p-1 hover:bg-red-50 rounded-full">
        <Heart size={18} />
      </button>
      <div className="text-right">
        <p className="text-xl font-black text-gray-900">${product.price.toFixed(2)}</p>
        <p className="text-sm text-gray-400 line-through">${product.oldPrice.toFixed(2)}</p>
      </div>
    </div>
  </div>
);

/* ── Product Card Grid ── */
const ProductCardGrid = ({ product }) => (
  <div className="bg-white border border-gray-200 rounded-2xl p-4 hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer group relative">
    <button className="absolute top-3 right-3 text-gray-300 hover:text-red-500 transition-colors p-1 hover:bg-red-50 rounded-full z-10">
      <Heart size={16} />
    </button>
    <div className={`w-full h-36 ${product.color} rounded-xl flex items-center justify-center mb-3 overflow-hidden group-hover:scale-105 transition-transform`}>
      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
    </div>
    <StarRating rating={product.rating} count={product.reviews} />
    <h3 className="text-sm font-semibold text-gray-700 mt-1.5 mb-1 line-clamp-2 group-hover:text-blue-600 transition-colors leading-snug">{product.name}</h3>
    <div className="flex items-center justify-between mt-2">
      <div>
        <p className="font-black text-gray-900 text-base">${product.price.toFixed(2)}</p>
        <p className="text-xs text-gray-400 line-through">${product.oldPrice.toFixed(2)}</p>
      </div>
    </div>
  </div>
);

/* ── Pagination ── */
const Pagination = () => (
  <div className="flex items-center gap-1 mt-6 justify-center">
    <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 transition-colors">
      <ChevronLeft size={15} />
    </button>
    {[1, 2, 3, "...", 10].map((p, i) => (
      <button key={i} className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-bold transition-colors ${p === 2 ? "bg-blue-600 text-white shadow-md" : "border border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
        {p}
      </button>
    ))}
    <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 transition-colors">
      <ChevronRightIcon size={15} />
    </button>
  </div>
);

/* ── Sidebar ── */
const Sidebar = ({ showBrandChecks = false }) => (
  <aside className="w-56 shrink-0">
    <FilterSection title="Category">
      <div className="space-y-1.5">
        {categories.map((cat, i) => (
          <div key={cat} className={`text-sm cursor-pointer py-0.5 transition-colors ${i === 0 ? "text-blue-600 font-bold" : "text-gray-600 hover:text-blue-600"}`}>
            {cat}
          </div>
        ))}
        <span className="text-blue-500 text-xs font-semibold cursor-pointer hover:underline">See all</span>
      </div>
    </FilterSection>

    <FilterSection title="Brands">
      <div className="space-y-2">
        {brands.map((brand) => (
          <label key={brand} className="flex items-center gap-2 cursor-pointer group">
            <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${showBrandChecks && (brand === "Samsung" || brand === "Apple" || brand === "Poco") ? "bg-blue-600 border-blue-600" : "border-gray-300 group-hover:border-blue-400"}`}>
              {showBrandChecks && (brand === "Samsung" || brand === "Apple" || brand === "Poco") && <Check size={10} className="text-white" />}
            </div>
            <span className="text-sm text-gray-600 group-hover:text-gray-800">{brand}</span>
          </label>
        ))}
        <span className="text-blue-500 text-xs font-semibold cursor-pointer hover:underline">See all</span>
      </div>
    </FilterSection>

    <FilterSection title="Features">
      <div className="space-y-2">
        {features.map((feat) => (
          <label key={feat} className="flex items-center gap-2 cursor-pointer group">
            <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${feat === "Metallic" && showBrandChecks ? "bg-blue-600 border-blue-600" : "border-gray-300 group-hover:border-blue-400"}`}>
              {feat === "Metallic" && showBrandChecks && <Check size={10} className="text-white" />}
            </div>
            <span className="text-sm text-gray-600 group-hover:text-gray-800">{feat}</span>
          </label>
        ))}
        <span className="text-blue-500 text-xs font-semibold cursor-pointer hover:underline">See all</span>
      </div>
    </FilterSection>

    <FilterSection title="Price range">
      <div className="space-y-3">
        <div className="relative h-1.5 bg-gray-200 rounded-full">
          <div className="absolute left-[20%] right-[30%] h-full bg-blue-500 rounded-full"></div>
          <div className="absolute left-[19%] top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-blue-500 rounded-full shadow cursor-pointer"></div>
          <div className="absolute right-[29%] top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-blue-500 rounded-full shadow cursor-pointer"></div>
        </div>
        <div className="flex items-center gap-2">
          <input readOnly placeholder="Min" className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-xs text-gray-600 bg-gray-50 cursor-default" />
          <span className="text-gray-400 text-xs">–</span>
          <input readOnly placeholder="Max" className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-xs text-gray-600 bg-gray-50 cursor-default" />
        </div>
        <button className="w-full bg-blue-600 text-white text-xs font-bold py-2 rounded-lg hover:bg-blue-700 transition-colors">Apply</button>
      </div>
    </FilterSection>

    <FilterSection title="Condition">
      <div className="space-y-2">
        {["Any", "Refurbished", "Brand new", "Old items"].map((cond) => (
          <label key={cond} className="flex items-center gap-2 cursor-pointer group">
            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${cond === "Any" ? "border-blue-600" : "border-gray-300 group-hover:border-blue-400"}`}>
              {cond === "Any" && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
            </div>
            <span className="text-sm text-gray-600 group-hover:text-gray-800">{cond}</span>
          </label>
        ))}
      </div>
    </FilterSection>

    <FilterSection title="Ratings">
      <div className="space-y-2">
        {[5, 4, 3, 2].map((r) => (
          <label key={r} className="flex items-center gap-2 cursor-pointer group">
            <div className="w-4 h-4 rounded border-2 border-gray-300 group-hover:border-blue-400 transition-colors"></div>
            <StarRating rating={r} count={null} />
          </label>
        ))}
      </div>
    </FilterSection>
  </aside>
);

/* ── Toolbar ── */
const Toolbar = ({ isGrid, showFilters }) => (
  <div className="flex items-center justify-between mb-4">
    <div className="flex items-center gap-2 flex-wrap">
      <p className="text-sm text-gray-600 font-medium shrink-0">
        <span className="font-black text-gray-800">12,911</span> items in <span className="font-semibold">Mobile accessory</span>
      </p>
      {showFilters && (
        <div className="flex flex-wrap gap-1.5 ml-2">
          {activeFilters.map((f) => (
            <span key={f} className="flex items-center gap-1 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-full">
              {f} <X size={10} className="cursor-pointer hover:text-red-500" />
            </span>
          ))}
          <span className="text-red-500 text-xs font-bold cursor-pointer hover:underline px-1 py-1">Clear all filter</span>
        </div>
      )}
    </div>
    <div className="flex items-center gap-3 shrink-0">
      {!showFilters && (
        <>
          <label className="flex items-center gap-1.5 text-xs text-gray-500 cursor-pointer">
            <div className="w-4 h-4 rounded border-2 border-gray-300"></div>
            Verified only
          </label>
          <select className="text-xs border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600 bg-white">
            <option>Featured</option>
            <option>Price: Low to High</option>
          </select>
        </>
      )}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
        <button className={`p-1.5 rounded-lg transition-colors ${!isGrid ? "bg-white text-blue-600 shadow-sm" : "text-gray-400 hover:text-gray-600"}`}>
          <List size={15} />
        </button>
        <button className={`p-1.5 rounded-lg transition-colors ${isGrid ? "bg-white text-blue-600 shadow-sm" : "text-gray-400 hover:text-gray-600"}`}>
          <LayoutGrid size={15} />
        </button>
      </div>
    </div>
  </div>
);

/* ── Newsletter Banner ── */
const NewsletterBanner = () => (
  <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8 text-center mt-10">
    <h3 className="text-lg font-black text-gray-800 mb-1">Subscribe on our newsletter</h3>
    <p className="text-gray-500 text-sm mb-4">Get daily news on upcoming offers from many suppliers all over the world</p>
    <div className="flex gap-2 max-w-sm mx-auto">
      <input readOnly placeholder="Email" className="flex-1 border border-gray-200 rounded-xl px-4 py-2 text-sm bg-white cursor-default" />
      <button className="bg-blue-600 text-white font-bold px-5 py-2 rounded-xl text-sm hover:bg-blue-700 transition-colors">Subscribe</button>
    </div>
  </div>
);

/* ── Breadcrumb ── */
const Breadcrumb = () => (
  <nav className="flex items-center gap-2 text-xs text-gray-400 mb-5">
    {["Home", "Clothings", "Men's wear", "Summer clothing"].map((c, i, arr) => (
      <span key={i} className="flex items-center gap-2">
        <span className={`cursor-pointer ${i < arr.length - 1 ? "hover:text-blue-600 transition-colors" : "text-gray-700 font-semibold"}`}>{c}</span>
        {i < arr.length - 1 && <ChevronRightIcon size={12} className="text-gray-300" />}
      </span>
    ))}
  </nav>
);

/* ── LIST VIEW PAGE ── */
export const ProductListingListView = () => (
  <div className="max-w-[1200px] mx-auto px-6 py-6">
    <Breadcrumb />
    <div className="flex gap-6">
      <Sidebar showBrandChecks={false} />
      <div className="flex-1">
        <Toolbar isGrid={false} showFilters={false} />
        <div className="space-y-3">
          {products.map((p) => <ProductCardList key={p.id} product={p} />)}
        </div>
        <Pagination />
        <NewsletterBanner />
      </div>
    </div>
  </div>
);

/* ── GRID VIEW PAGE ── */
export const ProductListingGridView = () => (
  <div className="max-w-[1200px] mx-auto px-6 py-6">
    <Breadcrumb />
    <div className="flex gap-6">
      <Sidebar showBrandChecks={true} />
      <div className="flex-1">
        <Toolbar isGrid={true} showFilters={true} />
        <div className="grid grid-cols-3 gap-4">
          {products.map((p) => <ProductCardGrid key={p.id} product={p} />)}
        </div>
        <Pagination />
        <NewsletterBanner />
      </div>
    </div>
  </div>
);

export default ProductListingListView;