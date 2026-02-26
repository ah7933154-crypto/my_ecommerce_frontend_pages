import electric_washing_machine from './assets/electronics/electric_washing_machine.jpg';
import haier_semiautomatic_washing_machine from './assets/electronics/haier_semiautomatic_washing_machine.jpg';
import infinic_hot_50_pro from './assets/electronics/infinix_hot_50_pro.jpg';
import iphone_12_pink from './assets/electronics/iphone_12_pink.jpg';
import phillips_tv from './assets/electronics/phillips_tv.jpg';
import smart_qled from './assets/electronics/smart_qled.jpg';
import washing_machine from './assets/electronics/washing_machine.jpg';
import grey_chair from './assets/furniture/grey_chair.jpg';
import wooden_table from './assets/furniture/wooden_table.jpg';
import white_skin_sofa from './assets/furniture/white_skin_sofa.jpg';
import black_white_stripped_shirt from './assets/men_fashion/black_white_stripped_shirt.avif';
import brown_summer_shirt from './assets/men_fashion/brown_summer_shirt.webp';
import green_old_money from './assets/men_fashion/green_old_money.jpg';
import short_sleeve_old_money from './assets/men_fashion/short_sleeve_old_money.jpg';
import black_pant from './assets/women_fashion/black_pant.jpg';
import blue_frock from './assets/women_fashion/blue_frock.jpg';
import pink_coat from './assets/women_fashion/pink_coat.jpg';

const commonSupplier = {
    supplier: "Guanjoi Trading LLC",
    location: "Germany, Berlin",
    status: "In stock",
    description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    features: ["Verified Seller", "Worldwide shipping", "2 years full warranty", "Refund Policy"]
};

export const allProducts = {
    "washing machine": [
        {
            id: 1, name: 'Electric Washing Machine', price: 500, oldPrice: 700, image: electric_washing_machine,
            category: "Electronics", rating: 4.5, reviews: 32, sold: 154, model: "#8786867", 
            style: "Classic style", certificate: "ISO-898921212", size: "34mm x 450mm x 19mm", memory: "36GB RAM",
            ...commonSupplier
        },
        {
            id: 2, name: 'Haier Semi-Automatic', price: 300, oldPrice: 450, image: haier_semiautomatic_washing_machine,
            category: "Electronics", rating: 4.0, reviews: 18, sold: 90, model: "#HR-9920", 
            style: "Modern", certificate: "CE-Verified", size: "40mm x 500mm x 20mm", memory: "N/A",
            ...commonSupplier
        },
    ],
    "tv": [
        {
            id: 3, name: 'Infinic Hot 50 Pro', price: 800, oldPrice: 1128, image: infinic_hot_50_pro,
            category: "TV", rating: 4.8, reviews: 120, sold: 450, model: "#INF-50", 
            style: "Ultra Slim", certificate: "4K-Certified", size: "50-inch screen", memory: "4GB RAM",
            ...commonSupplier
        },
        {
            id: 4, name: 'Phillips TV', price: 600, oldPrice: 850, image: phillips_tv,
            category: "TV", rating: 4.2, reviews: 45, sold: 210, model: "#PH-2024", 
            style: "Classic Black", certificate: "Energy Star", size: "42-inch screen", memory: "2GB RAM",
            ...commonSupplier
        },
        {
            id: 5, name: 'Smart QLED', price: 1000, oldPrice: 1400, image: smart_qled,
            category: "TV", rating: 4.9, reviews: 210, sold: 800, model: "#QLED-X", 
            style: "Bezel-less", certificate: "Dolby Vision", size: "65-inch screen", memory: "8GB RAM",
            ...commonSupplier
        },
    ],
    "mobile": [
        {
            id: 6, name: 'iPhone 12 Pink', price: 1200, oldPrice: 1500, image: iphone_12_pink,
            category: "Mobile", rating: 4.7, reviews: 500, sold: 1200, model: "#IP-12-P", 
            style: "Premium", certificate: "Apple Original", size: "6.1-inch", memory: "128GB",
            ...commonSupplier
        },
    ],
    "chair": [
        {
            id: 7, name: 'Grey Chair', price: 150, oldPrice: 200, image: grey_chair,
            category: "Furniture", rating: 4.3, reviews: 22, sold: 65, model: "#CH-GRY", 
            style: "Office Style", certificate: "Ergonomic", size: "Standard", memory: "N/A",
            ...commonSupplier
        },
    ],
    "table": [
        {
            id: 8, name: 'Wooden Table', price: 300, oldPrice: 400, image: wooden_table,
            category: "Furniture", rating: 4.5, reviews: 15, sold: 30, model: "#TBL-WD", 
            style: "Rustic", certificate: "Natural Wood", size: "120cm x 60cm", memory: "N/A",
            ...commonSupplier
        },
    ],
    "sofa": [
        {
            id: 9, name: 'White Skin Sofa', price: 700, oldPrice: 990, image: white_skin_sofa,
            category: "Furniture", rating: 4.6, reviews: 10, sold: 12, model: "#SOF-WHT", 
            style: "Luxury", certificate: "Leather Verified", size: "3-Seater", memory: "N/A",
            ...commonSupplier
        },
    ],
    "shirt": [
        {
            id: 10, name: 'Black & White Stripped', price: 50, oldPrice: 80, image: black_white_stripped_shirt,
            category: "Men Fashion", rating: 4.2, reviews: 88, sold: 300, model: "#SH-STR", 
            style: "Slim Fit", certificate: "Cotton 100%", size: "M, L, XL", memory: "N/A",
            ...commonSupplier
        },
        {
            id: 11, name: 'Brown Summer Shirt', price: 40, oldPrice: 65, image: brown_summer_shirt,
            category: "Men Fashion", rating: 4.4, reviews: 56, sold: 210, model: "#SH-BRN", 
            style: "Casual", certificate: "Breathable", size: "S, M, L", memory: "N/A",
            ...commonSupplier
        },
        {
            id: 12, name: 'Green Old Money', price: 60, oldPrice: 90, image: green_old_money,
            category: "Men Fashion", rating: 4.8, reviews: 140, sold: 500, model: "#SH-GRN", 
            style: "Elegant", certificate: "Premium Linen", size: "L, XL", memory: "N/A",
            ...commonSupplier
        },
        {
            id: 13, name: 'Short Sleeve Old Money', price: 55, oldPrice: 85, image: short_sleeve_old_money,
            category: "Men Fashion", rating: 4.6, reviews: 90, sold: 400, model: "#SH-SHT", 
            style: "Retro", certificate: "Soft Cotton", size: "M, L", memory: "N/A",
            ...commonSupplier
        },
    ],
    "pant": [
        {
            id: 14, name: 'Black Pant', price: 45, oldPrice: 70, image: black_pant,
            category: "Women Fashion", rating: 4.1, reviews: 30, sold: 150, model: "#PNT-BLK", 
            style: "Stretch", certificate: "Synthetic Mix", size: "28, 30, 32", memory: "N/A",
            ...commonSupplier
        },
    ],
    "frock": [
        {
            id: 15, name: 'Blue Frock', price: 70, oldPrice: 110, image: blue_frock,
            category: "Women Fashion", rating: 4.7, reviews: 45, sold: 120, model: "#FRK-BLU", 
            style: "Party Wear", certificate: "Silk", size: "Free Size", memory: "N/A",
            ...commonSupplier
        },
    ],
    "coat": [
        {
            id: 16, name: 'Pink Coat', price: 90, oldPrice: 150, image: pink_coat,
            category: "Women Fashion", rating: 4.9, reviews: 20, sold: 40, model: "#CT-PNK", 
            style: "Winter Formal", certificate: "Woolen", size: "M, L", memory: "N/A",
            ...commonSupplier
        },
    ],
};