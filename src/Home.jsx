import { ShieldCheck, Globe, Truck, Star, Tag, Zap, Package, Monitor, Sofa, ChevronRight } from 'lucide-react';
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

const categories = [

  { id: 1, name: "Automobiles" },
  { id: 2, name: "Clothes & Wear" },
  { id: 3, name: "Home Interior" },
  { id: 4, name: "Computer & Tech" },
  { id: 5, name: "Tools & Equipment" },
  { id: 6, name: "Sports & Outdoor" },
  { id: 7, name: "Animals & Pets" },
  { id: 8, name: "Machinery Tools" },
  { id: 9, name: "More Categories" },

];

const Deals = [
  { id: 1, name: "Smart Watches", discount: "15% OFF", color: "from-blue-50 to-indigo-100", badge: "bg-blue-600", image: smartWatchPng },
  { id: 2, name: "Laptops", discount: "10% OFF", color: "from-sky-50 to-cyan-100", badge: "bg-cyan-600", image: laptop },
  { id: 3, name: "GoPro Camera", discount: "25% OFF", color: "from-orange-50 to-amber-100", badge: "bg-orange-500", image: goPro },
  { id: 4, name: "Headphones", discount: "30% OFF", color: "from-purple-50 to-violet-100", badge: "bg-purple-600", image: headphone },
  { id: 5, name: "Canon Cameras", discount: "5% OFF", color: "from-green-50 to-emerald-100", badge: "bg-green-600", image: canonCamera },
];

const homeOutdoor = [
  { id: 1, name: "Sofa Chairs", price: "From $299", image: pinkSofa, bg: "bg-amber-50" },
  { id: 2, name: "Lamps", price: "From $49", image: lamp, bg: "bg-yellow-50" },
  { id: 3, name: "Kitchen Material", price: "From $129", image: kitchenMaterial, bg: "bg-red-50" },
  { id: 4, name: "Pots & Pans", price: "From $39", image: pot, bg: "bg-orange-50" },
  { id: 5, name: "Kitchen Gadgets", price: "From $79", image: kitchenMixer, bg: "bg-lime-50" },
  { id: 6, name: "Blenders", price: "From $89", image: kitchenMixer, bg: "bg-green-50" },
  { id: 7, name: "Home Appliances", price: "From $199", image: homeAppliance, bg: "bg-blue-50" },
  { id: 8, name: "Coffee Makers", price: "From $149", image: coffeemaker, bg: "bg-stone-50" },
];

const electronics = [
  { id: 1, name: "Smart Watches", price: "From $19", image: smartWatchJpg },
  { id: 2, name: "Cameras", price: "From $89", image: canonCameraBlack },
  { id: 3, name: "Headphones", price: "From $10", image: headset },
  { id: 4, name: "Smartphones", price: "From $120", image: iphone12Pink },
  { id: 5, name: "Gaming", price: "From $39", image: goPro },
  { id: 6, name: "Laptops", price: "From $399", image: laptop },
  { id: 7, name: "Tablets", price: "From $150", image: infinixHot50Pro },
  { id: 8, name: "Electric Gear", price: "From $25", image: electricKettle },
];

const recommendedItems = [
  { id: 1, name: "T-shirts with multiple colors, for men", price: "$10.30", image: blueShirt, tag: "Best Seller" },
  { id: 2, name: "Jeans shorts for men blue color", price: "$10.30", image: jeansShorts, tag: "New" },
  { id: 3, name: "Brown winter coat medium size", price: "$12.50", image: brownWinterCoat, tag: "Sale" },
  { id: 4, name: "Jeans bag for travel for men", price: "$34.00", image: jeansBagMen, tag: "" },
  { id: 5, name: "Leather wallet", price: "$99.00", image: leatherWalletMen, tag: "Premium" },
  { id: 6, name: "Canon camera 20x zoom", price: "$9.99", image: canonCameraBlack, tag: "Deal" },
  { id: 7, name: "Headset for gaming", price: "$8.99", image: headset, tag: "Hot" },
  { id: 8, name: "Smartwatch silver color", price: "$10.30", image: smartWatchJpg, tag: "" },
  { id: 9, name: "Blue backpack for school", price: "$10.30", image: image, tag: "New" },
  { id: 10, name: "Electric kettle 1.5L", price: "$10.30", image: electricKettle, tag: "" },
];
const regions = [
  { name: "Arabic Emirates", shop: "shopname.ae", flag: "🇦🇪" },
  { name: "Australia", shop: "shopname.com.au", flag: "🇦🇺" },
  { name: "United States", shop: "shopname.us", flag: "🇺🇸" },
  { name: "Russia", shop: "shopname.ru", flag: "🇷🇺" },
  { name: "Italy", shop: "shopname.it", flag: "🇮🇹" },
  { name: "Denmark", shop: "denmark.com.dk", flag: "🇩🇰" },
  { name: "France", shop: "shopname.fr", flag: "🇫🇷" },
  { name: "China", shop: "shopname.cn", flag: "🇨🇳" },
  { name: "Great Britain", shop: "shopname.co.uk", flag: "🇬🇧" },
  { name: "Germany", shop: "shopname.de", flag: "🇩🇪" },
];

/* ── Reusable section title ── */
const SectionTitle = ({ title, subtitle }) => (
  <div className="mb-6">
    <h2 className="text-2xl font-black text-gray-800 tracking-tight">{title}</h2>
    {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
  </div>
);

const Home = () => {
  return (
    <div className="max-w-[1200px] mx-auto px-6 py-8 space-y-14">

      {/*  Hero Section  */}
      <section className="flex gap-4 h-[420px]">
        <div className="w-60 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden shrink-0">
          <div className="w-60 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden shrink-0">
            <div className="flex flex-col">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center justify-between px-5 py-3 hover:bg-blue-50 cursor-pointer transition-all group border-b border-gray-50 last:border-0"
                >
                  <span className="text-sm text-gray-700 group-hover:text-blue-600 font-medium transition-colors">
                    {cat.name}
                  </span>
                  <ChevronRight
                    size={16}
                    className="text-gray-300 group-hover:text-blue-400 group-hover:translate-x-1 transition-all"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-2xl overflow-hidden relative shadow-xl">
          <div className="absolute inset-0 opacity-20"
            style={{ backgroundImage: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.2) 0%, transparent 50%)" }}>
          </div>
          <div className="relative z-10 h-full flex flex-col justify-center px-10">
            <div className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full w-fit mb-4 backdrop-blur-sm">
              🔥 Summer Collection 2025
            </div>
            <h1 className="text-4xl font-black text-white leading-tight mb-3">
              Latest trending<br />
              <span className="text-yellow-300">Electronic items</span>
            </h1>
            <p className="text-blue-100 text-sm mb-6 max-w-xs">
              Discover top electronics, fashion, and home goods from global suppliers — all in one place.
            </p>
            <button className="bg-white text-blue-700 font-bold px-6 py-2.5 rounded-xl w-fit hover:bg-yellow-300 hover:text-blue-900 transition-all shadow-lg text-sm">
              Learn more →
            </button>
          </div>
          <div className="absolute right-8 bottom-0 text-[140px] opacity-20 select-none leading-none">📦</div>
        </div>

        <div className="w-52 flex flex-col gap-4 shrink-0">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex flex-col items-center gap-3">
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-2xl">👤</div>
            <p className="text-sm font-bold text-gray-700 text-center">Hi, user<br /><span className="text-gray-400 font-normal text-xs">Let's get started</span></p>
            <button className="w-full bg-blue-600 text-white text-xs font-bold py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Join Now
            </button>
            <button className="w-full border border-blue-600 text-blue-600 text-xs font-bold py-2 rounded-lg hover:bg-blue-50 transition-colors">
              Log In
            </button>
          </div>
          <div className="bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl p-4 shadow-sm">
            <p className="text-white text-xs font-bold">💥 Get 10% OFF</p>
            <p className="text-orange-100 text-xs mt-1">with a new supplier sign-up</p>
          </div>
          <div className="bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl p-4 shadow-sm">
            <p className="text-white text-xs font-bold">✉️ Send Quotes</p>
            <p className="text-blue-100 text-xs mt-1">with supplier preferences</p>
          </div>
        </div>
      </section>

      {/*  Deals  Offers  */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black text-gray-800">Deals & Offers</h2>
            <p className="text-sm text-gray-500 mt-0.5">Handpicked deals that expire soon</p>
          </div>
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-2">
            <span className="text-red-500 font-bold text-sm">⏱ Ends in:</span>
            <div className="flex gap-1">
              {["03", "21", "47"].map((t, i) => (
                <span key={i} className="bg-red-500 text-white text-xs font-black px-2 py-1 rounded">
                  {t}{["h", "m", "s"][i]}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-5 gap-4">
          {Deals.map((deal) => (
            <div key={deal.id} className="...">
              <div className="h-24 flex items-center justify-center mb-3">
                <img src={deal.image} alt={deal.name} className="h-full object-contain group-hover:scale-110 transition-transform" />
              </div>
              <p className="font-bold text-gray-800 text-sm mb-2">{deal.name}</p>
              ...
            </div>
          ))}
        </div>
      </section>

      {/*  Home  Outdoor  */}
      <section>
        <div className="flex gap-4">
          <div className="w-64 bg-gradient-to-br from-amber-100 to-orange-200 rounded-2xl p-6 flex flex-col justify-between shrink-0 shadow-sm">
            <div>
              <h3 className="text-xl font-black text-gray-800 mb-2">Home &<br />Outdoor</h3>
              <p className="text-sm text-gray-600">Transform your living space with our curated selection.</p>
            </div>
            <div className="text-6xl mb-2">🛋️</div>
            <button className="bg-white text-gray-700 font-bold text-sm px-4 py-2 rounded-xl hover:bg-amber-50 transition-colors shadow-sm w-fit">
              Source Now →
            </button>
          </div>
          <div className="grid grid-cols-4 grid-rows-2 gap-3 flex-1">
            {homeOutdoor.map((item) => (
              <div key={item.id} className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col justify-between hover:shadow-md hover:border-blue-200 hover:-translate-y-0.5 transition-all cursor-pointer group">
                <div>
                  <p className="font-bold text-gray-800 text-sm">{item.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{item.price}</p>
                </div>
                <img src={item.image} alt={item.name} className="w-14 h-14 object-contain self-end group-hover:scale-110 transition-transform" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/*  Consumer Electronics  */}
      <section>
        <div className="flex gap-4">
          <div className="w-64 bg-gradient-to-br from-slate-800 to-blue-900 rounded-2xl p-6 flex flex-col justify-between shrink-0 shadow-lg">
            <div>
              <h3 className="text-xl font-black text-white mb-2">Consumer<br />Electronics</h3>
              <p className="text-sm text-blue-300">Top gadgets at unbeatable wholesale prices.</p>
            </div>
            <div className="text-6xl mb-2">💻</div>
            <button className="bg-blue-500 text-white font-bold text-sm px-4 py-2 rounded-xl hover:bg-blue-400 transition-colors w-fit">
              Source Now →
            </button>
          </div>
          <div className="grid grid-cols-4 grid-rows-2 gap-3 flex-1">
            {electronics.map((item) => (
              <div key={item.id} className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col justify-between hover:shadow-md hover:border-blue-200 hover:-translate-y-0.5 transition-all cursor-pointer group">
                <div>
                  <p className="font-bold text-gray-800 text-sm">{item.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{item.price}</p>
                </div>
                <div className="h-16 w-full flex justify-end items-end">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full object-contain group-hover:scale-110 transition-transform"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Inquiry Banner ── */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl overflow-hidden shadow-xl">
        <div className="flex items-center gap-0">
          <div className="flex-1 p-10 text-white">
            <div className="text-5xl mb-4">📬</div>
            <h2 className="text-3xl font-black mb-3 leading-tight">
              An easy way to send<br />requests to all suppliers
            </h2>
            <p className="text-blue-100 text-sm max-w-xs leading-relaxed">
              Connect with thousands of verified suppliers worldwide. Get competitive quotes fast.
            </p>
            <div className="flex gap-4 mt-6">
              {[
                { icon: <ShieldCheck size={16} />, text: "Verified suppliers" },
                { icon: <Globe size={16} />, text: "Worldwide reach" },
                { icon: <Truck size={16} />, text: "Fast shipping" },
              ].map((f, i) => (
                <div key={i} className="flex items-center gap-1.5 text-blue-100 text-sm">
                  {f.icon}
                  <span>{f.text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white m-8 p-7 rounded-2xl shadow-2xl w-96 shrink-0">
            <h3 className="text-lg font-black text-gray-800 mb-5">Send Quote to Suppliers</h3>
            <input
              type="text"
              placeholder="What item do you need?"
              readOnly
              className="w-full border-2 border-gray-100 bg-gray-50 p-3 rounded-xl mb-3 text-sm text-gray-700 placeholder-gray-400 cursor-default"
            />
            <textarea
              placeholder="Type more details..."
              readOnly
              className="w-full border-2 border-gray-100 bg-gray-50 p-3 rounded-xl mb-3 h-20 text-sm text-gray-700 placeholder-gray-400 cursor-default resize-none"
            />
            <div className="flex gap-3 mb-4">
              <input
                type="number"
                placeholder="Quantity"
                readOnly
                className="border-2 border-gray-100 bg-gray-50 p-3 rounded-xl w-1/2 text-sm cursor-default"
              />
              <select className="border-2 border-gray-100 bg-gray-50 p-3 rounded-xl w-1/2 text-sm text-gray-500">
                <option>Pcs</option>
                <option>Kg</option>
              </select>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl w-full transition-colors text-sm">
              Send Inquiry →
            </button>
          </div>
        </div>
      </section>

      <section>
        <SectionTitle title="Recommended Items" subtitle="Handpicked just for you" />
        <div className="grid grid-cols-5 gap-4">
          {recommendedItems.map((item) => (
            <div key={item.id} className="...">
              ...
              <div className="h-32 flex items-center justify-center mb-3">
                <img src={item.image} alt={item.name} className="h-full w-full object-contain group-hover:scale-105 transition-transform" />
              </div>
              <p className="font-black text-gray-800 text-sm">{item.price}</p>
              <p className="text-gray-500 text-xs mt-1 leading-snug line-clamp-2">{item.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Extra Services ── */}
      <section>
        <SectionTitle title="Our Extra Services" subtitle="Everything you need to trade globally" />
        <div className="grid grid-cols-4 gap-5">
          {[
            { title: "Source from Industry Hubs", desc: "Access verified manufacturers and suppliers.", icon: "🔍", color: "from-blue-50 to-indigo-100" },
            { title: "Customize Your Products", desc: "Branded packaging and custom designs.", icon: "📦", color: "from-purple-50 to-violet-100" },
            { title: "Fast, Reliable Shipping", desc: "Ocean or air freight handled globally.", icon: "✈️", color: "from-sky-50 to-cyan-100" },
            { title: "Product Inspection", desc: "Quality monitoring before shipment.", icon: "🛡️", color: "from-green-50 to-emerald-100" },
          ].map((service, i) => (
            <div key={i} className={`bg-gradient-to-br ${service.color} border border-white rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer group`}>
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{service.icon}</div>
              <h4 className="font-black text-gray-800 text-sm mb-2">{service.title}</h4>
              <p className="text-gray-500 text-xs leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Suppliers by Region ── */}
      <section>
        <SectionTitle title="Suppliers by Region" subtitle="Connect with local experts worldwide" />
        <div className="grid grid-cols-5 gap-4">
          {regions.map((reg, i) => (
            <div key={i} className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl p-4 hover:shadow-md hover:border-blue-200 hover:-translate-y-0.5 transition-all cursor-pointer group">
              <span className="text-2xl">{reg.flag}</span>
              <div>
                <p className="text-sm font-bold text-gray-700 group-hover:text-blue-600 transition-colors">{reg.name}</p>
                <p className="text-xs text-gray-400">{reg.shop}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="bg-gradient-to-br from-gray-900 to-slate-800 rounded-3xl p-12 text-center shadow-2xl">
        <div className="text-5xl mb-4">✉️</div>
        <h2 className="text-3xl font-black text-white mb-2">Subscribe to Our Newsletter</h2>
        <p className="text-gray-400 text-sm mb-8 max-w-md mx-auto">
          Get daily news on upcoming offers from suppliers all over the world. No spam, ever.
        </p>
        <div className="flex gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email address..."
            readOnly
            className="flex-1 bg-white/10 border-2 border-white/20 text-white placeholder-gray-500 px-5 py-3 rounded-xl text-sm outline-none cursor-default"
          />
          <button className="bg-blue-500 hover:bg-blue-400 text-white font-bold px-6 py-3 rounded-xl text-sm transition-colors shrink-0">
            Subscribe
          </button>
        </div>
        <p className="text-gray-600 text-xs mt-4">Join 50,000+ subscribers. Unsubscribe anytime.</p>
      </section>

    </div>
  );
};

export default Home;