import { Check, ShieldCheck, Globe, Heart, ChevronRight, Star } from 'lucide-react';
import React, { useState } from 'react';
import { allProducts } from './ProductData';
import blueShirt from './assets/blue_shirt.webp'
import brownWinterCoat from './assets/brown_winter_coat.jpg'
import canonCameraBlack from './assets/canon_camera_black.jpg'
import canonCamera from './assets/CanonCamera.png'
import coffeemaker from './assets/coffeemaker.jpg'
import deals from './assets/Deals.jpg'
import electricKettle from './assets/electric_kettle.webp'
import goPro from './assets/GoPro.png'
import headphone from './assets/Headphone.png'
import headset from './assets/headset.jpg'
import homeAppliance from './assets/homeappliance.jpg'
import image from './assets/image.png'
import jeansBagMen from './assets/jeans_bag_men.jpg'
import jeansShorts from './assets/jeans_shorts.webp'
import kitchenMaterial from './assets/kitchenmaterial.jpg'
import kitchenMixer from './assets/kitchenmixer.jpg'
import lamp from './assets/lamp.jpg'
import laptop from './assets/Laptop.png'
import leatherWalletMen from './assets/leather_wallet_men.webp'
import pinkSofa from './assets/pink_sofa.jpg'
import pot from './assets/pot.jpg'
import reactLogo from './assets/react.svg'
import smartWatchJpg from './assets/smart_watch.jpg'
import smartWatchPng from './assets/SmartWatch.png'

const product = {
  name: "Mens Long Sleeve T-shirt Cotton Base Layer Slim Muscle",
  price: 98.00, oldPrice: 128.00, midPrice: 90.00, lowestPrice: 78.00,
  rating: 9.3, reviews: 32, sold: 154, status: "In stock",
  supplier: "Guanjoi Trading LLC", location: "Germany, Berlin",
  model: "#8786867", style: "Classic style", certificate: "ISO-898921212",
  size: "34mm x 450mm x 19mm", memory: "36GB RAM", image: blueShirt,
};

const mayLike = [
  { id: 1, name: "Men Blue Shirt Casual Wear", price: 99.50, image: blueShirt },
  { id: 2, name: "Brown Winter Coat Formal", price: 123.00, image: brownWinterCoat },
  { id: 3, name: "Smart Watch Modern Design", price: 103.00, image: smartWatchPng },
  { id: 4, name: "Leather Wallet For Men", price: 139.00, image: leatherWalletMen },
  { id: 5, name: "Men Jeans Shorts Summer", price: 117.00, image: jeansShorts },
];


const relatedProducts = [
  { id: 1, name: "Laptop High Performance", price: 32.00, oldPrice: 40.00, image: laptop },
  { id: 2, name: "Canon Camera Professional", price: 32.00, oldPrice: 40.00, image: canonCamera },
  { id: 3, name: "Wireless Headset", price: 32.00, oldPrice: 40.00, image: headset },
  { id: 4, name: "Kitchen Mixer Machine", price: 32.00, oldPrice: 40.00, image: kitchenMixer },
  { id: 5, name: "Cooking Pot Steel", price: 32.00, oldPrice: 40.00, image: pot },
  { id: 6, name: "Electric Kettle Fast Boil", price: 32.00, oldPrice: 40.00, image: electricKettle },
];

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <Star key={i} size={13} className={i < Math.floor(rating / 2) ? "text-amber-400 fill-amber-400" : "text-gray-200 fill-gray-200"} />
    ))}
    <span className="text-sm font-bold text-gray-700 ml-1">{rating}</span>
  </div>
);

const ProductDetail = () => {
  const [activeTab, setActiveTab] = useState('description');

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-6 space-y-6">

      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-gray-400">
        {["Home", "Clothings", "Men's wear", "Summer clothing"].map((c, i, arr) => (
          <span key={i} className="flex items-center gap-2">
            <span className={`cursor-pointer ${i < arr.length - 1 ? "hover:text-blue-600 transition-colors" : "text-gray-700 font-semibold"}`}>{c}</span>
            {i < arr.length - 1 && <ChevronRight size={12} className="text-gray-300" />}
          </span>
        ))}
      </nav>

      {/* Main layout */}
      <div className="flex gap-5">
        {/* Main product card */}
        <div className="flex-1 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="flex gap-7">
            {/* Gallery */}
            <div className="w-64 shrink-0">
              <div className="w-full h-60 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mb-3 border border-gray-100 overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex gap-2">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className={`w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center cursor-pointer border-2 transition-colors overflow-hidden ${i === 0 ? "border-blue-500" : "border-gray-200 hover:border-blue-300"}`}>
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <Check size={14} className="text-green-500" />
                <span className="text-green-600 text-xs font-bold">{product.status}</span>
              </div>
              <h1 className="text-xl font-black text-gray-900 mb-3 leading-snug">{product.name}</h1>
              <div className="flex items-center gap-4 mb-4 text-sm">
                <StarRating rating={product.rating} />
                <span className="text-gray-300">|</span>
                <span className="text-gray-500"><span className="text-gray-700 font-bold">{product.reviews}</span> reviews</span>
                <span className="text-gray-300">|</span>
                <span className="text-gray-500"><span className="text-gray-700 font-bold">{product.sold}</span> sold</span>
              </div>

              {/* Pricing tiers */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-xl p-4 mb-4 flex divide-x divide-orange-200">
                {[
                  { price: `$${product.price.toFixed(2)}`, range: "50–100 pcs", red: true },
                  { price: `$${product.midPrice.toFixed(2)}`, range: "100–700 pcs" },
                  { price: `$${product.lowestPrice.toFixed(2)}`, range: "700+ pcs" },
                ].map((t, i) => (
                  <div key={i} className={`flex-1 text-center ${i > 0 ? "px-4" : "pr-4"}`}>
                    <p className={`text-lg font-black ${t.red ? "text-red-500" : "text-gray-800"}`}>{t.price}</p>
                    <p className="text-xs text-gray-400">{t.range}</p>
                  </div>
                ))}
              </div>

              {/* Specs */}
              <div className="space-y-1.5 text-sm border-t border-gray-100 pt-3">
                {[
                  ["Price", "Negotiable"], ["Type", "Classic shirts"], ["Material", "Plastic material"],
                  ["Design", "Modern nice"], ["Customization", "Customized logo and design custom packages"],
                  ["Protection", "Refund Policy"], ["Warranty", "2 years full warranty"],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-3 gap-2">
                    <span className="text-gray-400">{k}:</span>
                    <span className="col-span-2 text-gray-700">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="w-52 shrink-0 space-y-4">
          {/* Supplier card */}
          <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-100">
              <div className="w-10 h-10 bg-blue-600 rounded-xl text-white flex items-center justify-center font-black text-sm shadow-md">G</div>
              <div>
                <p className="text-[10px] text-gray-400">Supplier</p>
                <p className="text-xs font-bold text-gray-800 leading-tight">{product.supplier}</p>
              </div>
            </div>
            <div className="space-y-2 text-xs mb-3">
              <p className="text-gray-600 flex items-center gap-1.5">🇩🇪 {product.location}</p>
              <p className="text-gray-600 flex items-center gap-1.5"><ShieldCheck size={13} className="text-green-500" /> Verified Seller</p>
              <p className="text-gray-600 flex items-center gap-1.5"><Globe size={13} className="text-blue-500" /> Worldwide shipping</p>
            </div>
            <button className="w-full bg-blue-600 text-white text-xs font-bold py-2 rounded-xl hover:bg-blue-700 transition-colors mb-1.5">Send inquiry</button>
            <button className="w-full border border-gray-200 text-blue-600 text-xs font-bold py-2 rounded-xl hover:bg-blue-50 transition-colors">Seller's profile</button>
            <button className="w-full flex items-center justify-center gap-1.5 text-xs text-gray-500 hover:text-red-500 mt-2 py-1.5 hover:bg-red-50 rounded-xl transition-colors">
              <Heart size={13} /> Save for later
            </button>
          </div>

          {/* You may like */}
          <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
            <h4 className="text-sm font-black text-gray-800 mb-3">You may like</h4>
            <div className="space-y-3">
              {mayLike.map((item) => (
                <div key={item.id} className="flex gap-2 cursor-pointer group">
                  <div className="w-11 h-11 bg-gray-100 rounded-xl shrink-0 overflow-hidden group-hover:bg-blue-50 transition-colors">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-600 leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">{item.name}</p>
                    <p className="text-xs font-black text-gray-900 mt-0.5">${item.price.toFixed(2)}</p>
                    <p className="text-[10px] text-gray-400 line-through">${(item.price + 0.50).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="flex border-b border-gray-100">
          {['Description', 'Reviews', 'Shipping', 'About seller'].map((tab) => {
            const key = tab.toLowerCase().replace(' ', '');
            return (
              <button key={tab} onClick={() => setActiveTab(key)}
                className={`py-3.5 px-6 text-sm font-bold transition-colors ${activeTab === key ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50/50" : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"}`}>
                {tab}
              </button>
            );
          })}
        </div>
        <div className="p-6">
          <p className="text-gray-600 text-sm leading-relaxed mb-3">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse.
          </p>
          <p className="text-gray-600 text-sm leading-relaxed mb-5">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <div className="grid grid-cols-2 gap-y-2 text-sm max-w-xs mb-4">
            {[["Model", product.model], ["Style", product.style], ["Certificate", product.certificate], ["Size", product.size], ["Memory", product.memory]].map(([k, v]) => (
              <React.Fragment key={k}>
                <span className="text-gray-400">{k}:</span>
                <span className="text-gray-700">{v}</span>
              </React.Fragment>
            ))}
          </div>
          <ul className="space-y-1.5">
            {["Some great feature name here", "Lorem ipsum dolor sit amet, consectetur", "Duis aute irure dolor in reprehenderit", "Some great feature name here"].map((f, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                <Check size={14} className="text-green-500 shrink-0" /> {f}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Related products */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-black text-gray-800 mb-4">Related products</h2>
        <div className="grid grid-cols-6 gap-3">
          {relatedProducts.map((item) => (
            <div key={item.id} className="border border-gray-200 rounded-2xl p-3 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group">
              <div className="h-20 flex items-center justify-center mb-2 bg-gray-50 rounded-xl overflow-hidden group-hover:scale-105 transition-transform">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <p className="text-xs text-gray-600 font-medium line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors">{item.name}</p>
              <p className="text-blue-600 font-black text-sm mt-1">${item.price.toFixed(2)}</p>
              <p className="text-gray-400 text-xs line-through">${item.oldPrice.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Promo banner */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-500 rounded-2xl p-7 flex items-center justify-between shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 80% 50%, white 0%, transparent 60%)" }}></div>
        <div className="relative z-10">
          <h3 className="text-xl font-black text-white mb-1">Super discount on more than 100 USD</h3>
          <p className="text-blue-200 text-sm">Have you ever finally just yet, funny imo.</p>
        </div>
        <button className="bg-orange-400 hover:bg-orange-500 text-white font-black px-7 py-3 rounded-xl text-sm transition-colors shrink-0 shadow-md relative z-10">
          Shop now →
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;