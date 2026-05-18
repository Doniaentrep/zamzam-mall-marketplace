import { useState } from 'react';
import { ALL_PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import TopNavBar from '../components/TopNavBar';


// Fallback product
const FALLBACK_PRODUCT = {
    id: 'default',
    category: 'Furniture',
    vendor: 'Artisan Marrakech',
    vendor_logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJAKnInaO_E0WrXP0Mi67Qq4InH38aGhfH70C-FKLSevUC4Bx_xaJwgmiX4jMfM7DDreQZMxojtQRxQmwz7Uv2jJ1O5jW-sTr8cmXNX4gGcom1u6An5YyL2ctW7-lsrlJG-soDdXhN1rOiRqrQYB4l8_FWl4U9lXbP8PRdbeVUyPPEJFy6TZXdTBLHGY1d0nTVmP0sm1joGVSMxPsUBS6hBd8E-fm3-JoZ0O-M8lm_OwZR3cbK9tt3Oz8N_SYA4O224WC-G_x1v5yf',
    title: 'Royal Atlas Velvet Sofa',
    price: 12500,
    old_price: 15000,
    rating: 4.5,
    reviews: 124,
    image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCD7TtA5LJbNztVXcLt8Al4EzE5T-i5bMwN-3UcZ-8OpyoElyf67RRE_Ebq-DykmGO1jqEC1ckfETNpUnQU2DN45i61a6_h6q_sD_r5vGChR52_T_CQqWyzBuFpx5J-iMhqsRMS_4hJvn_pTCOWLgD-B1rwDHGXP9vKPTZwgJhA0MagPwy4foMK2k2AnS6UcqkoGaHmBfrwDDg6ZNBV2x3f7DXIxCcNH3iJZIP0mtDzPJ5qfH-LNmEW6WeG2XwzTJ-XZUlh4gM0X8xe',
    description: 'The Royal Atlas Velvet Sofa brings the timeless elegance of Moroccan riads into the modern home. Handcrafted by master artisans in Marrakech.',
    specs: [
      'Frame: Solid Cedar wood, hand-carved detailing.',
      'Upholstery: 100% Polyester Performance Velvet (Emerald Zellige).',
      'Dimensions: W: 220cm x D: 90cm x H: 85cm. Seat Height: 45cm.',
      'Care: Professional cleaning recommended. Avoid direct sunlight.'
    ]
};

export default function ProductDetail({ navigate, productId = 'p1' }: { navigate: (path: string) => void, productId?: string }) {
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);

  const found = ALL_PRODUCTS.find(p => p.id === productId);

  let product = found ? {
    ...FALLBACK_PRODUCT,
    ...found,
    vendor_logo: FALLBACK_PRODUCT.vendor_logo,
    description: found.description || FALLBACK_PRODUCT.description,
    old_price: Math.round(found.price * 1.15),
    specs: [
      `Catégorie: ${found.category}`,
      `Vendeur: ${found.vendor}`,
      `Note: ${found.rating}/5 (${found.reviews} avis)`,
    ]
  } : FALLBACK_PRODUCT;

  return (
    <div className="bg-background text-on-background font-body-md text-body-md antialiased min-h-screen flex flex-col">
      <TopNavBar navigate={navigate} />
      <main className="flex-grow pt-24 pb-xxl px-md md:px-lg max-w-container-max mx-auto w-full">
        <div className="flex items-center space-x-sm text-on-surface-variant font-label-md text-label-md mb-lg">
          <a className="hover:text-primary transition-colors cursor-pointer" onClick={() => navigate('/')}>Home</a>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <a className="hover:text-primary transition-colors cursor-pointer" onClick={() => navigate(`/category/${product.category}`)}>{product.category}</a>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <span className="text-on-surface">{product.title}</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl">
          <div className="space-y-md">
            <div className="aspect-square bg-surface-container-lowest rounded-lg overflow-hidden border border-outline-variant relative">
              <img alt="Main Product Image" className="w-full h-full object-cover" src={product.image_url}/>
              <div className="absolute top-md right-md bg-white/90 backdrop-blur-sm rounded-full p-sm shadow-sm cursor-pointer hover:bg-surface-container-low transition-colors">
                <span className="material-symbols-outlined text-primary">zoom_in</span>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-md">
              <div className="aspect-square bg-surface-container-lowest rounded-lg overflow-hidden border-2 border-primary cursor-pointer">
                <img alt="Thumbnail 1" className="w-full h-full object-cover" src={product.image_url}/>
              </div>
              {/* Optional: Add more thumbnails here if available, currently just duplicating for MVP look */}
              <div className="aspect-square bg-surface-container-lowest rounded-lg overflow-hidden border border-outline-variant opacity-70 hover:opacity-100 cursor-pointer transition-opacity">
                <img alt="Thumbnail 2" className="w-full h-full object-cover" src={product.image_url} style={{ filter: 'brightness(0.8)' }}/>
              </div>
              <div className="aspect-square bg-surface-container-lowest rounded-lg overflow-hidden border border-outline-variant opacity-70 hover:opacity-100 cursor-pointer transition-opacity">
                <img alt="Thumbnail 3" className="w-full h-full object-cover" src={product.image_url} style={{ filter: 'brightness(1.2)' }}/>
              </div>
              <div className="aspect-square bg-surface-container-lowest rounded-lg overflow-hidden border border-outline-variant opacity-70 hover:opacity-100 cursor-pointer transition-opacity flex items-center justify-center bg-surface-container">
                <span className="material-symbols-outlined text-on-surface-variant text-[32px]">play_circle</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col space-y-lg">
            <div>
              <div className="flex items-center space-x-sm mb-sm">
                <span className="bg-surface-container px-sm py-xs rounded text-primary font-label-md text-label-md">Premium Collection</span>
                <div className="flex items-center text-primary-container">
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-[18px]">star_half</span>
                  <span className="text-on-surface-variant font-label-md text-label-md ml-xs">({product.reviews} Reviews)</span>
                </div>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface mb-xs">{product.title}</h1>
              <div className="flex items-center space-x-md border-y border-outline-variant py-sm mt-md">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container">
                  <img alt="Vendor Logo" className="w-full h-full object-cover" src={product.vendor_logo}/>
                </div>
                <div className="flex-grow">
                  <div className="flex items-center space-x-xs">
                    <span className="font-label-md text-label-md text-on-surface font-semibold">{product.vendor}</span>
                    <span className="material-symbols-outlined text-primary text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                  </div>
                  <span className="font-body-md text-body-md text-on-surface-variant text-sm">Crafted in Morocco • 99% Positive</span>
                </div>
                <button className="flex items-center space-x-xs text-primary hover:text-primary-container transition-colors font-label-md text-label-md">
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  <span>Chat</span>
                </button>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-4 mb-xl">
                <span className="font-display-md text-4xl text-on-background font-black tracking-tight">{product.price.toFixed(2)} DH</span>
                {product.old_price && (
                  <span className="text-xl text-on-surface-variant line-through">{product.old_price.toFixed(2)} DH</span>
                )}
                {product.old_price && (
                  <span className="bg-secondary/10 text-secondary-fixed-dim px-2 py-1 rounded font-bold text-sm tracking-wider uppercase">
                    Save {Math.round(((product.old_price - product.price) / product.old_price) * 100)}%
                  </span>
                )}
              </div>
            </div>
            {product.category === 'Furniture' && (
              <div className="space-y-md">
                <div>
                  <span className="font-label-md text-label-md text-on-surface font-semibold block mb-sm">Upholstery / Finish Color: <span className="font-normal text-on-surface-variant">Emerald Zellige</span></span>
                  <div className="flex space-x-sm">
                    <div className="w-10 h-10 rounded-full bg-primary cursor-pointer ring-2 ring-primary ring-offset-2"></div>
                    <div className="w-10 h-10 rounded-full bg-[#8B0000] cursor-pointer hover:ring-2 hover:ring-outline hover:ring-offset-2 transition-all"></div>
                    <div className="w-10 h-10 rounded-full bg-[#D4A843] cursor-pointer hover:ring-2 hover:ring-outline hover:ring-offset-2 transition-all"></div>
                  </div>
                </div>
                <div>
                  <span className="font-label-md text-label-md text-on-surface font-semibold block mb-sm">Size / Layout</span>
                  <div className="grid grid-cols-2 gap-sm">
                    <div className="border-2 border-primary rounded-lg p-sm text-center cursor-pointer bg-surface-container-low">
                      <span className="font-label-md text-label-md text-primary font-bold">Standard Size</span>
                    </div>
                    <div className="border border-outline-variant rounded-lg p-sm text-center cursor-pointer hover:border-outline transition-colors">
                      <span className="font-label-md text-label-md text-on-surface-variant">Large (+15%)</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {product.category === 'Lighting' && (
              <div className="space-y-md">
                <div>
                  <span className="font-label-md text-label-md text-on-surface font-semibold block mb-sm">Metal Finish: <span className="font-normal text-on-surface-variant">Antique Brass</span></span>
                  <div className="flex space-x-sm">
                    <div className="w-10 h-10 rounded-full bg-[#b5a642] cursor-pointer ring-2 ring-primary ring-offset-2" title="Antique Brass"></div>
                    <div className="w-10 h-10 rounded-full bg-[#b87333] cursor-pointer hover:ring-2 hover:ring-outline hover:ring-offset-2 transition-all" title="Copper"></div>
                    <div className="w-10 h-10 rounded-full bg-[#c0c0c0] cursor-pointer hover:ring-2 hover:ring-outline hover:ring-offset-2 transition-all" title="Silver"></div>
                  </div>
                </div>
              </div>
            )}

            {product.category === 'Textiles' && (
              <div className="space-y-md">
                <div>
                  <span className="font-label-md text-label-md text-on-surface font-semibold block mb-sm">Dimensions:</span>
                  <div className="grid grid-cols-2 gap-sm">
                    <div className="border-2 border-primary rounded-lg p-sm text-center cursor-pointer bg-surface-container-low">
                      <span className="font-label-md text-label-md text-primary font-bold">150 x 250 cm</span>
                    </div>
                    <div className="border border-outline-variant rounded-lg p-sm text-center cursor-pointer hover:border-outline transition-colors">
                      <span className="font-label-md text-label-md text-on-surface-variant">200 x 300 cm</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div className="flex flex-col space-y-sm pt-md">
              <button onClick={() => { addToCart(product as any, 1); alert('Ajouté au panier!'); }} className="w-full bg-primary text-on-primary font-label-md text-label-md py-md rounded-lg hover:bg-primary-container transition-colors shadow-sm flex items-center justify-center space-x-sm">
                <span className="material-symbols-outlined">shopping_cart</span>
                <span>Ajouter au Panier</span>
              </button>
              <button onClick={() => navigate('/checkout')} className="w-full bg-secondary-container text-on-secondary-container font-label-md text-label-md py-md rounded-lg hover:bg-[#E0B548] transition-colors shadow-sm font-bold">
                Buy Now
              </button>
              <div className="flex items-center justify-center space-x-md text-on-surface-variant font-label-md text-label-md mt-sm">
                <div className="flex items-center space-x-xs">
                  <span className="material-symbols-outlined text-[18px]">local_shipping</span>
                  <span>Ships in 3-5 Days</span>
                </div>
                <span className="text-outline-variant">•</span>
                <div className="flex items-center space-x-xs">
                  <span className="material-symbols-outlined text-[18px]">verified_user</span>
                  <span>Secure Checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-xxl border border-outline-variant rounded-lg bg-surface-container-lowest overflow-hidden">
          <div className="flex border-b border-outline-variant bg-surface-container-low">
            <button className="px-lg py-md font-label-md text-label-md text-primary border-b-2 border-primary bg-surface-container-lowest font-bold">Details & Specs</button>
            <button className="px-lg py-md font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors">Shipping & Returns</button>
            <button className="px-lg py-md font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors">Vendor Policies</button>
          </div>
          <div className="p-lg md:p-xl font-body-md text-body-md text-on-surface space-y-md">
            <p>{product.description}</p>
            <ul className="list-disc pl-lg space-y-sm text-on-surface-variant">
              {product.specs.map((spec, i) => (
                <li key={i}>{spec}</li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <footer className="bg-surface-container-lowest dark:bg-surface-container-high border-t-4 border-primary dark:border-primary-container w-full py-xxl">
        <div className="max-w-container-max mx-auto px-lg flex flex-col md:flex-row justify-between items-start gap-lg">
          <div>
            <div className="font-headline-md text-headline-md text-primary mb-sm">Zamzam Mall</div>
            <p className="font-body-md text-body-md text-on-surface-variant">© 2024 Zamzam Mall. Crafted with Moroccan Heritage.</p>
          </div>
          <div className="flex flex-wrap gap-md font-body-md text-body-md">
            <a className="text-on-surface-variant dark:text-on-surface hover:text-primary transition-colors transition-opacity hover:opacity-90" href="#">About Us</a>
            <a className="text-on-surface-variant dark:text-on-surface hover:text-primary transition-colors transition-opacity hover:opacity-90" href="#">Vendor Terms</a>
            <a className="text-on-surface-variant dark:text-on-surface hover:text-primary transition-colors transition-opacity hover:opacity-90" href="#">Privacy Policy</a>
            <a className="text-on-surface-variant dark:text-on-surface hover:text-primary transition-colors transition-opacity hover:opacity-90" href="#">Contact Support</a>
            <a className="text-on-surface-variant dark:text-on-surface hover:text-primary transition-colors transition-opacity hover:opacity-90" href="#">Shipping Info</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
