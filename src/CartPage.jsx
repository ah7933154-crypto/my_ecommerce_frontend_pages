import { Trash2, Heart, ShoppingCart, Shield, Headphones, Truck, ChevronDown, ChevronRight } from 'lucide-react';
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
import blackPant from './assets/women_fashion/black_pant.jpg';
import blueFrock from './assets/women_fashion/blue_frock.jpg';
import pinkCoat from './assets/women_fashion/pink_coat.jpg';
import blackWhiteStrippedShirt from './assets/men_fashion/black_white_stripped_shirt.avif';
import brownSummerShirt from './assets/men_fashion/brown_summer_shirt.webp';
import greenOldMoney from './assets/men_fashion/green_old_money.jpg';
import shortSleeveOldMoney from './assets/men_fashion/short_sleeve_old_money.jpg';
import electricWashingMachine from './assets/electronics/electric_washing_machine.jpg';
import haierSemiautomaticWashing from './assets/electronics/haier_semiautomatic_washing_machine.jpg';
import infinixHot50Pro from './assets/electronics/infinix_hot_50_pro.jpg';
import iphone12Pink from './assets/electronics/iphone_12_pink.jpg';
import phillipsTv from './assets/electronics/phillips_tv.jpg';
import smartQled from './assets/electronics/smart_qled.jpg';
import washingMachine from './assets/electronics/washing_machine.jpg';
import greyChair from './assets/furniture/grey_chair.jpg';
import whiteSkinSofa from './assets/furniture/white_skin_sofa.jpg';
import woodenTable from './assets/furniture/wooden_table.jpg';

const cartItems = [
  {
    id: 1,
    name: "Premium Cotton T-shirt - Multi-color Pack",
    specs: "Size: Medium, Color: Blue, Material: Cotton",
    seller: "Momet Factory LLC",
    qty: 9,
    price: 578.99,
    image: blueShirt,
    color: "bg-blue-50",
  },
  {
    id: 2,
    name: "Men's Slim Fit Denim Jeans Shorts",
    specs: "Size: 32, Color: Classic Blue, Material: Denim",
    seller: "Bag Factory LLC",
    qty: 3,
    price: 98.00,
    image: jeansShorts,
    color: "bg-indigo-50",
  },
  {
    id: 3,
    name: "Professional DSLR Camera - 20x Optical Zoom",
    specs: "Color: Black, Battery: Li-ion, Warranty: 1 Year",
    seller: "Asr. Muzpar",
    qty: 1,
    price: 170.50,
    image: canonCameraBlack,
    color: "bg-slate-100",
  },
];

const savedItems = [
  { id: 1, name: "GoPro HERO6 4K Action Camera", price: 299.50, image: goPro, color: "bg-slate-50" },
  { id: 2, name: "Modern Leather Wallet for Men", price: 45.00, image: leatherWalletMen, color: "bg-orange-50" },
  { id: 3, name: "High-Performance Laptop 15.6\"", price: 899.00, image: laptop, color: "bg-blue-50" },
  { id: 4, name: "Smart Watch with Health Tracking", price: 120.00, image: smartWatchPng, color: "bg-gray-50" },
];

const subtotal = cartItems.reduce((s, i) => s + i.price, 0);
const discount = 60.00;
const tax = 14.00;
const total = subtotal - discount + tax;

const ShoppingCartPage = () => (
  <div className="max-w-[1200px] mx-auto px-6 py-8 space-y-6">

    <h1 className="text-2xl font-black text-gray-800">My cart <span className="text-gray-400 font-normal text-lg">({cartItems.length})</span></h1>

    <div className="flex gap-6 items-start">

      {/* ── Cart Items ── */}
      <div className="flex-1 space-y-3">
        {cartItems.map((item) => (
          <div key={item.id} className="bg-white border border-gray-200 rounded-2xl p-5 flex gap-4 hover:shadow-sm transition-shadow">
            <div className={`w-24 h-24 ${item.color} rounded-xl flex items-center justify-center shrink-0`}>
              <img src={item.image} className="h-20 object-contain" />
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-800 text-sm mb-1 hover:text-blue-600 cursor-pointer transition-colors">{item.name}</h3>
              <p className="text-xs text-gray-400 mb-0.5">{item.specs}</p>
              <p className="text-xs text-blue-500 font-medium mb-3">{item.seller}</p>
              <div className="flex items-center gap-3">
                <button className="text-red-400 hover:text-red-600 text-xs font-semibold flex items-center gap-1 hover:bg-red-50 px-2 py-1 rounded-lg transition-colors">
                  <Trash2 size={13} /> Remove
                </button>
                <button className="text-blue-500 hover:text-blue-700 text-xs font-semibold flex items-center gap-1 hover:bg-blue-50 px-2 py-1 rounded-lg transition-colors">
                  <Heart size={13} /> Save for later
                </button>
              </div>
            </div>

            {/* Qty + Price */}
            <div className="flex flex-col items-end justify-between shrink-0">
              <p className="text-lg font-black text-gray-900">${item.price.toFixed(2)}</p>
              <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-2 py-1">
                <button className="w-6 h-6 flex items-center justify-center text-gray-500 hover:text-blue-600 font-bold text-lg transition-colors">−</button>
                <span className="text-sm font-bold text-gray-800 w-5 text-center">{item.qty}</span>
                <button className="w-6 h-6 flex items-center justify-center text-gray-500 hover:text-blue-600 font-bold text-lg transition-colors">+</button>
              </div>
            </div>
          </div>
        ))}

        {/* Back / Remove all */}
        <div className="flex items-center justify-between mt-2">
          <button className="flex items-center gap-2 text-blue-600 text-sm font-bold hover:underline">
            ← Back to shop
          </button>
          <button className="text-red-400 text-sm font-semibold hover:text-red-600 hover:underline transition-colors">
            Remove all
          </button>
        </div>

        {/* Trust badges */}
        <div className="grid grid-cols-3 gap-4 mt-4">
          {[
            { icon: <Shield size={20} className="text-blue-500" />, title: "Secure payment", desc: "Have you ever finally just lust" },
            { icon: <Headphones size={20} className="text-blue-500" />, title: "Customer support", desc: "Have you ever finally just lust" },
            { icon: <Truck size={20} className="text-blue-500" />, title: "Free delivery", desc: "Have you ever finally just lust" },
          ].map((b) => (
            <div key={b.title} className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3 hover:shadow-sm transition-shadow">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                {b.icon}
              </div>
              <div>
                <p className="text-xs font-bold text-gray-700">{b.title}</p>
                <p className="text-[10px] text-gray-400 leading-tight">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Saved for later */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 mt-2">
          <h3 className="text-base font-black text-gray-800 mb-4">Saved for later</h3>
          <div className="grid grid-cols-4 gap-4">
            {savedItems.map((item) => (
              <div key={item.id} className="border border-gray-200 rounded-2xl p-3 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group">
                <div className={`w-full h-28 ${item.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-105 transition-transform`}>
                  <img src={item.image} className="h-24 object-contain" />
                </div>
                <p className="text-xs text-gray-600 font-medium line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors">{item.name}</p>
                <p className="font-black text-gray-900 mt-1">${item.price.toFixed(2)}</p>
                <button className="flex items-center gap-1 text-blue-600 text-xs font-bold mt-2 hover:underline">
                  <ShoppingCart size={12} /> Move to cart
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ── Order Summary ── */}
      <div className="w-72 shrink-0 space-y-4">
        {/* Coupon */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
          <h4 className="text-sm font-black text-gray-800 mb-3">Have a coupon?</h4>
          <div className="flex gap-2">
            <input readOnly placeholder="Add promo code" className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-xs bg-gray-50 cursor-default text-gray-500" />
            <button className="bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors shrink-0">Apply</button>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
          <h4 className="text-sm font-black text-gray-800 mb-4">Order Summary</h4>
          <div className="space-y-3 text-sm border-b border-gray-100 pb-4 mb-4">
            <div className="flex justify-between">
              <span className="text-gray-500">Subtotal:</span>
              <span className="font-bold text-gray-800">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Discount:</span>
              <span className="font-bold text-red-500">-${discount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Tax:</span>
              <span className="font-bold text-gray-800">+${tax.toFixed(2)}</span>
            </div>
          </div>
          <div className="flex justify-between items-center mb-5">
            <span className="font-black text-gray-800 text-base">Total:</span>
            <span className="font-black text-xl text-gray-900">${total.toFixed(2)}</span>
          </div>
          <button className="w-full bg-green-500 hover:bg-green-600 text-white font-black py-3 rounded-xl text-sm transition-colors shadow-md flex items-center justify-center gap-2">
            <ShoppingCart size={16} /> Checkout →
          </button>
          <div className="flex justify-center gap-3 mt-4">
            {["💳", "🅿️", "🅰️", "🍎", "📱"].map((p, i) => (
              <span key={i} className="text-xl opacity-40 hover:opacity-70 transition-opacity cursor-pointer">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* ── Promo banner ── */}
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

export default ShoppingCartPage;