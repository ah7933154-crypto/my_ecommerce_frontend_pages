const Footer = () => {
  const cols = [
    { title: "About", links: ["About Us", "Find Store", "Categories", "Blogs"] },
    { title: "Partnership", links: ["About Us", "Find Store", "Categories", "Blogs"] },
    { title: "Information", links: ["Help Center", "Money Refund", "Shipping Info", "Contact Us"] },
    { title: "For Users", links: ["Login", "Register", "Settings", "My Orders"] },
  ];

  return (
    <footer className="w-full bg-white border-t border-gray-200 mt-16">
      <div className="max-w-[1200px] mx-auto px-6 pt-12 pb-8 grid grid-cols-6 gap-10">
        {/* Brand */}
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md">B</div>
            <span className="text-blue-600 text-2xl font-black tracking-tight">Brand</span>
          </div>
          <p className="text-gray-500 text-sm mb-6 leading-relaxed max-w-xs">
            The world's leading B2B marketplace, connecting buyers and suppliers globally since 2020.
          </p>
          <div className="flex gap-2">
            {[
              { label: "f", bg: "bg-blue-600" },
              { label: "t", bg: "bg-sky-500" },
              { label: "in", bg: "bg-blue-700" },
              { label: "ig", bg: "bg-gradient-to-br from-pink-500 to-orange-400" },
              { label: "yt", bg: "bg-red-600" },
            ].map((s) => (
              <button key={s.label} className={`w-9 h-9 ${s.bg} rounded-full flex items-center justify-center text-white text-xs font-bold hover:opacity-80 hover:scale-110 transition-all shadow-sm`}>
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {cols.map((col) => (
          <div key={col.title}>
            <h4 className="font-black text-gray-800 mb-4 text-sm uppercase tracking-wide">{col.title}</h4>
            <ul className="space-y-2.5">
              {col.links.map((link) => (
                <li key={link}>
                  <span className="text-gray-500 text-sm hover:text-blue-600 cursor-pointer transition-colors font-medium">{link}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* App badges */}
      <div className="max-w-[1200px] mx-auto px-6 pb-8">
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-gray-700 mb-1">Get it on mobile</p>
            <p className="text-xs text-gray-400">Download our app for the best experience</p>
          </div>
          <div className="flex gap-3">
            <button className="bg-black text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-gray-800 transition-colors flex items-center gap-2">
              🍎 App Store
            </button>
            <button className="bg-black text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-gray-800 transition-colors flex items-center gap-2">
              🤖 Google Play
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-100 bg-gray-50 py-4">
        <div className="max-w-[1200px] mx-auto px-6 flex justify-between items-center">
          <p className="text-gray-400 text-xs">© 2025 Brand Inc. All rights reserved.</p>
          <div className="flex items-center gap-6 text-gray-400 text-xs">
            {["Privacy Policy", "Terms of Use", "Cookie Settings"].map((link) => (
              <span key={link} className="hover:text-blue-600 cursor-pointer transition-colors">{link}</span>
            ))}
            <span className="flex items-center gap-1.5 font-medium">🇺🇸 English</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;