import ProductCard from "@/components/ProductCard";
import { motion } from "framer-motion";

const products = [
  {
    id: 1,
    name: "Handwoven Rattan Basket",
    price: 1979,
    image: "https://www.onlygfx.com/wp-content/uploads/2024/08/hand-woven-rattan-baskets-cover.jpg",
    badge: "New",
    category: "textiles",
    origin: "Bo",
    sort: "newest",
    material: "fabric"
  },
  {
    id: 2,
    name: "Handcarved Wooden Bowl",
    price: 2859,
    image: "https://cdn11.bigcommerce.com/s-3y1hjx24/images/stencil/608x608/products/30873/71802/IMG_E7824__16300.1692311621.JPG?c=2",
    badge: "Popular",
       category: "woodwork",
    origin:  "Kenema",
    sort:  "popular",
    material:"wood"
  },
  {
    id: 3,
    name: "Artisan Pottery Set",
    price: 3959,
    image: "https://i.etsystatic.com/52989827/c/1925/1925/421/412/il/2f330c/6831303591/il_600x600.6831303591_4nnh.jpg",
    badge: "Limited",
       category:"pottery",
    origin:"Freetown",
    sort: "newest",
    material: "clay"

  },
  {
    id: 4,
    name: "Handwoven Textile",
    price: 3079,
    image: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fagriculture.com.ph%2F2020%2F01%2F20%2Fraw-materials-of-hand-woven-textile-in-miagao-town-are-grown-from-soil%2F&psig=AOvVaw1npm_FCgUAOfjXu1M09QxR&ust=1755232514056000&source=images&cd=vfe&opi=89978449&ved=0CBQQjRxqFwoTCOij-fW8iY8DFQAAAAAdAAAAABAS",
    badge: "Premium",
       category: "textiles",
    origin:"Makeni",
    sort: "popular",
    material: "fabric"
  },
  {
    id: 5,
    name: "Handmade Ceramic Mug",
    price: 1099,
    image: "https://www.rialheim.co.za/cdn/shop/files/RialheimAfrican_Mug-4.png?v=1724852695&width=1000",
    badge: "Custom",
       category: "pottery",
    origin:"Bonthe",  
    sort: "price-low",
    material: "clay"
  },
  {
    id: 6,
    name: "Handcarved Wooden Sculpture",
    price: 4399,
    image: "https://i.etsystatic.com/27753976/r/il/c5befb/6897569710/il_340x270.6897569710_kiq9.jpg",
    badge: "Special",
       category: "metalwork",
    origin: "Kono",
    sort: "newest",
    material: "metal"
  
  },
  {
    id: 7,
    name: "Handcrafted Leather Wallet",
    price: 2599,
    image: "https://allehandbags.com/cdn/shop/files/IMG_5557.jpg?v=1725399936&width=990",
    badge: "Classic",
       category:  "glass",
    origin: "Freetown",
    sort: "popular",
    material: "glass"
  },
  {
    id: 8,
    name: "Bespoke Silver Necklace",
    price: 4999,
    image: "https://i.etsystatic.com/46954652/r/il/ce9900/6804820174/il_1588xN.6804820174_8pyn.jpg",
    badge: "Elegant",
       category: "jewelry",
    origin: "Bo",
    sort: "newest",
    material: "stone"
  },
  {
    id: 9,
    name: "Vintage Copper Teapot",
    price: 3299,
    image: "https://i.etsystatic.com/44235049/r/il/888255/6881034396/il_1588xN.6881034396_6hqu.jpg",
    badge: "Vintage",
       category: "jewellery",
    origin: "kenema",
    sort: "popular",
    materal:"copper"
  },
  {
    id: 10,
    name: "Handmade Wool Blanket",
    price: 5999,
    image: "https://i.etsystatic.com/41035352/c/1939/1939/238/505/il/87859b/5769122680/il_600x600.5769122680_mglf.jpg",
    badge: "Warm",
       category: "textiles",
    origin:"makeni",
    sort:"price-high",
    material: "wool"
  },
  {
    id: 11,
    name: "Artisan Soap Set",
    price: 899,
    image: "https://i.etsystatic.com/15964968/r/il/b46c30/5431960960/il_1588xN.5431960960_pbzt.jpg",
    badge: "Natural",
       category:"soap",
    origin:"Freetown",
    sort:"price-low",
    material: "herbs"
  },
  {
    id: 12,
    name: "Handpainted Porcelain Plate",
    price: 2199,
    image: "https://i.etsystatic.com/33438443/r/il/ed07d0/4351767348/il_600x600.4351767348_e7xt.jpg",
    badge: "Artisan",  
     category:"ceramics",
    origin:" Kambia",
    sort: "popular",
    material: "porcelain"

  },
  {
    id: 13,
    name: "Macrame Wall Hanging",
    price: 3499,
    image: "https://i.etsystatic.com/28442333/c/2189/2189/364/0/il/27cb26/5805647218/il_600x600.5805647218_fthm.jpg",
    badge: "Boho",
       category: "decor",
    origin: "Port Loko",
    sort: "newest",
    material: "cotton"
  },
  {
    id: 14,
    name: "Handcrafted Wooden Clock",
    price: 2799,
    image: "https://i.etsystatic.com/30346754/r/il/e99e9d/7112221153/il_600x600.7112221153_7zht.jpg",
    badge: "Rustic",
       category:"woodwork",
    origin:"Kailahun",
    sort:"price-low",
    material: "wood"
  },
  {
    id: 15,
    name: "Embroidered Cushion Cover",
    price: 1599,
    image: "https://i.etsystatic.com/26916187/r/il/e69704/6947087956/il_600x600.6947087956_ql51.jpg",
    badge: "Cozy",
       category:"textiles",
    origin:"Tonkolili",
    sort:"popular",
    material: "fabric"
  },
  {
    id: 16,
    name: "Handmade Scented Candle",
    price: 1299,
    image: "https://i.etsystatic.com/57784705/r/il/7193a0/6971101320/il_600x600.6971101320_efj2.jpg",
    badge: "Aromatic",
       category:" candles",
    origin: "Western Area",
    sort: "newest",
    material: "wax"
  },
  {
    id: 17,
    namge: "Artisan Glass Vase",
    price: 3499,
    image: "https://i.etsystatic.com/22334455/r/il/opqr12/2233445566/il_300x300.2233445566_vase.jpg",
    badge: "Elegant",
       category: "glasswork",
    origin: "Bombali",
    sort: "price-high",
    material: "glass"
    
  },
  {
    id: 18,
    name: "Handwoven Picnic Basket",
    price: 3199,
    image: "https://i.etsystatic.com/31190338/r/il/2986be/5522019730/il_600x600.5522019730_8trr.jpg",
    badge: "Outdoor",
       category: "baskets",
    origin: "Karene",
    sort: "popular",
    material: "rattan"
  },
  {
    id: 19,
    name: "Handcrafted Wooden Spoon Set",
    price: 899,
    image: "https://i.etsystatic.com/57895872/r/il/8d7e1e/6763865613/il_600x600.6763865613_o9hn.jpg",
    badge: "Kitchen",
       category:  "woodwork",
    origin: "Kambia",
    sort: "newest",
    material: "wood"
  },
  {
    id: 20,
    name: "Handmade Clay Planter",
    price: 1799,
    image: "https://i.etsystatic.com/6426954/r/il/761516/4000531495/il_600x600.4000531495_903q.jpg",
    badge: "Green",
       category: "ceramics",
    origin:   "Port Loko",
    sort: "price-low",
    material: "clay"
  },
  {
    id: 21,
    name: "Artisan Beaded Bracelet",
    price: 799,
    image: "https://i.etsystatic.com/53740094/r/il/ac36dc/6881931523/il_600x600.6881931523_2bos.jpg",
    badge: "Trendy",
       category: "jewelry",
    origin: "Western Area",
    sort: "popular",
    material: "beads"
  },
  {
    id: 22,
    name: "Handwoven Straw Hat",
    price: 2099,
    image: "https://i.etsystatic.com/34685822/r/il/8f17e6/5636184680/il_600x600.5636184680_5ab5.jpg",
    badge: "Summer",
       category: "accessories",
    origin: "Tonkolili",
    sort: "newest",
    material: "straw"
  },
  {
    id: 23,
    name: "Handcrafted Wooden Toy",
    price: 1299,
    image: "https://i.etsystatic.com/26085547/r/il/f0ff82/4886925563/il_600x600.4886925563_989c.jpg",
    badge: "Kids",
       category:  "woodwoork",
    origin: "Kono",
    sort: "price-low",
    material: "wood"
  },
  {
    id: 24,
    name: "Handmade Felt Purse",
    price: 1499,
    image: "https://i.etsystatic.com/5834064/r/il/4e876d/6969287722/il_600x600.6969287722_fyru.jpg",
    badge: "Soft",
       category: "jewellery",
    origin: "Bo",
    sort: "popular",
    material: "leather"
  },
  {
    id: 25,
    name: "Artisan Stoneware Bowl",
    price: 2399,
    image: "https://i.etsystatic.com/6986060/r/il/59cb59/7063835461/il_600x600.7063835461_214e.jpg",
    badge: "Durable",
       category: "ceramics",
    origin: "Freetown",
    sort: "newest",
    material: "stone"
  },
  {
    id: 26,
    name: "Handwoven Cotton Rug",
    price: 4599,
    image: "https://i.etsystatic.com/37885912/c/710/710/0/203/il/aef2f8/4392289818/il_600x600.4392289818_5fax.jpg",
    badge: "Home",
       category: "textiles",
    origin: "Makeni",
    sort: "price-high",
    material: "wool"
  },
  {
    id: 27,
    name: "Handcrafted Metal Lantern",
    price: 3299,
    image: "https://i.etsystatic.com/49888286/r/il/222f6f/5748113321/il_600x600.5748113321_ifsg.jpg",
    badge: "Decor",
    category: "metalwork",
    origin: "Kenema",
    sort: "popular",
    material: "metal"
  },
  {
    id: 28,
    name: "Handmade Wool Scarf",
    price: 1899,
    image: "https://i.etsystatic.com/38201803/r/il/8fec90/6820563893/il_600x600.6820563893_oo4b.jpg",
    badge: "Winter",
       category: "textiles",
    origin: "Bonthe",
    sort: "newest",
    material: "fabric"
  },
  {
    id: 29,
    name: "Artisan Ceramic Plate",
    price: 2199,
    image: "https://i.etsystatic.com/14151617/r/il/klmn56/1415161777/il_300x300.1415161777_ceramic.jpg",
    badge: "Handmade",
       category: "ceramics",
    origin: "kono",
    sort: "price-low",
    material: "clay"
  },
  {
    id: 30,
    name: "Handwoven Market Bag",
    price: 1799,
    image: "https://i.etsystatic.com/14042768/r/il/eb5ce0/5449052375/il_600x600.5449052375_n8zd.jpg",
    badge: "Eco",
       category: "Textiles & Weaving",
    origin: "freetown",
    sort: "popular",
    material: "cotton"
  },
  {
    id: 31,
    name: "Handcrafted Wooden Frame",
    price: 2099,
    image: "https://i.etsystatic.com/6270621/r/il/35a194/7042011932/il_600x600.7042011932_4sma.jpg",
    badge: "Classic",
       category: "woodwork",
    origin: "Bonthe",
    sort: "newest",
    material: "cotton"
  },
  {
    id: 32,
    name: "Handmade Soap Dish",
    price: 999,
    image: "https://i.etsystatic.com/13455165/c/1599/1599/185/182/il/bddc20/3779889352/il_600x600.3779889352_c1ds.jpg",
    badge: "Bath",
       category: "soap",
    origin: "Port Loko",
    sort:   "price-low",
    material: "ceramic"
  },
  {
    id: 33,
    name: "Artisan Embroidered Tote",
    price: 2499,
    image: "https://i.etsystatic.com/31695446/r/il/776cdb/6305969379/il_600x600.6305969379_16ti.jpg",
    badge: "Fashion",
       category: "Glass Art",
    origin: "Tonkolili",
    sort: "popular",
    material: "fabric"
  },
  {
    id: 34,
    name: "Handwoven Picnic Blanket",
    price: 3299,
    image: "https://i.etsystatic.com/23554941/r/il/bc2d1d/7014846415/il_600x600.7014846415_50g5.jpg",
    badge: "Outdoor",
       category: "textiles",
    origin:   "freetown",
    sort: "newest",
    material: "cotton"
  },
  {
    id: 35,
    name: "Handcrafted Wooden Jewelry Box",
    price: 3899,
    image: "https://i.etsystatic.com/8768733/r/il/1a8510/6309007645/il_600x600.6309007645_f5db.jpg",
    badge: "Gift",
       category:  "woodwork",
    origin: "Kambia",
    sort: "price-high",
    material: "wood"
  },
];

const galleryVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 30 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
};

const ProductGallery = () => (
  <section className="py-16 md:py-24 bg-gray-50">
    <div className="container mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-4 relative inline-block"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Our Collection
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-amber-800 -mb-4"></span>
        </motion.h2>
        <motion.p
          className="text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          Explore our exclusive range of handcrafted artisan pieces
        </motion.p>
      </div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={galleryVariants}
        initial="hidden"
        animate="visible"
      >
        {products.map((product, idx) => (
          <motion.div key={product.id} variants={cardVariants} whileHover={{ scale: 1.05 }}>
            <ProductCard product={product} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default ProductGallery;
