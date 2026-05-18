import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { MOCK_LISTING_PRODUCTS } from './ProductListing';
import TopNavBar from '../components/TopNavBar';

// Mock Data
const MOCK_VENDORS = [
  { id: 'v1', shop_name: 'Artisanat Marrakech', status: 'active', banner: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=800&q=80', description: 'Trésors de l\'artisanat marocain, tapis et poteries.' },
  { id: 'v2', shop_name: 'Lattafa Orient', status: 'active', banner: 'https://images.unsplash.com/photo-1595425970377-c9703bc48b2d?w=800&q=80', description: 'Parfums, Bakhour et senteurs orientales de luxe.' },
  { id: 'v3', shop_name: 'Zamzam Supermarché', status: 'active', banner: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800&q=80', description: 'Tout pour votre quotidien au meilleur prix.' }
];

export default function Home({ navigate }: { navigate: (path: string) => void }) {
  const { cartCount, addToCart } = useCart();
  const [viewMode, setViewMode] = useState<'catalog' | 'vendors'>('catalog');

  const CATEGORIES = [
    { name: 'Parfum & Bakhour', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&q=80' },
    { name: 'Cuisine & Art de la Table', image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=600&q=80' },
    { name: 'Décoration Marocaine', image: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=600&q=80' },
    { name: 'Électroménager', image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&q=80' },
    { name: 'Supermarché', image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=600&q=80' }
  ];

  const trendingProducts = MOCK_LISTING_PRODUCTS.slice(0, 4);

  return (
    <div className="bg-[#f8f9fa] font-body-md text-body-md text-on-surface antialiased min-h-screen flex flex-col">
      <TopNavBar navigate={navigate} />

      <main className="pt-[60px] pb-xxl flex-1 w-full">
        {viewMode === 'catalog' ? (
          <>
            {/* 1. Hero Section - Immersive Marrakech Vibe */}
            <section className="relative w-full h-[600px] flex items-center justify-center overflow-hidden">
              <img alt="Zamzam Mall Marrakech" className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAGnwbywkPIsw0r1f8fUoCdJMEvYWXyqlKEXt-8KTNZZaOPvsvvk0U03qdcJAps3oShO9CCnj5-AsL80aA1bHER5SPuYH89tQsnzrbyo6YPd8MrYfLytAIcnlYrSGBsU5xbFDSCZUw=s1360-w1360-h1020-rw" style={{ objectPosition: 'center center', filter: 'blur(0.3px)', transform: 'scale(1.4) translateX(20%)' }} />
              <div className="absolute inset-0 bg-gradient-to-r from-[#00917C]/90 via-[#00917C]/60 to-[#00917C]/20"></div>
              
              <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col items-start text-white">
                <span className="inline-block px-4 py-1.5 bg-[#F8C11A] text-[#00917C] rounded-full font-bold text-xs mb-6 tracking-widest uppercase shadow-lg animate-fade-in-up">Bienvenue à Marrakech</span>
                <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight max-w-3xl drop-shadow-lg">
                  L'Authenticité du Grand Mall chez Vous
                </h1>
                <p className="text-lg md:text-xl mb-10 max-w-2xl font-medium leading-relaxed text-white/90 drop-shadow-md">
                  Découvrez Zamzam Mall. L'expérience unique des grands centres commerciaux de Marrakech, directement depuis votre salon. Parfums, artisanat, et essentiels du quotidien.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button onClick={() => navigate('/products')} className="bg-[#F8C11A] hover:bg-white text-[#00917C] px-8 py-4 rounded-full font-bold text-lg transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 duration-300">
                    Découvrir la Boutique
                  </button>
                  <button onClick={() => setViewMode('vendors')} className="bg-white/20 border-2 border-white/50 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/30 transition-all backdrop-blur-md">
                    Voir les Artisans
                  </button>
                </div>
              </div>
            </section>

            {/* 2. Trust Badges Section */}
            <section className="bg-white py-8 border-b border-gray-200 shadow-sm relative z-20 -mt-4 mx-4 md:mx-12 rounded-2xl">
              <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div className="flex flex-col items-center gap-2">
                  <span className="material-symbols-outlined text-4xl text-[#00917C]">local_shipping</span>
                  <h4 className="font-bold text-gray-800">Livraison Rapide</h4>
                  <p className="text-sm text-gray-500">Partout au Maroc</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <span className="material-symbols-outlined text-4xl text-[#00917C]">payments</span>
                  <h4 className="font-bold text-gray-800">Paiement à la Livraison</h4>
                  <p className="text-sm text-gray-500">100% Sécurisé</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <span className="material-symbols-outlined text-4xl text-[#00917C]">verified</span>
                  <h4 className="font-bold text-gray-800">Qualité Garantie</h4>
                  <p className="text-sm text-gray-500">Produits authentiques</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <span className="material-symbols-outlined text-4xl text-[#00917C]">support_agent</span>
                  <h4 className="font-bold text-gray-800">Support 24/7</h4>
                  <p className="text-sm text-gray-500">À votre écoute</p>
                </div>
              </div>
            </section>

            {/* 3. Top Categories */}
            <section className="py-20 max-w-[1400px] mx-auto px-6 lg:px-12">
              <div className="flex justify-between items-end mb-10">
                <div>
                  <h2 className="text-4xl font-black text-gray-900 tracking-tight">Nos Rayons Phares</h2>
                  <p className="text-gray-500 mt-2 text-lg">L'essentiel de Zamzam Mall Marrakech</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                {CATEGORIES.map((cat, idx) => (
                  <a key={idx} onClick={(e) => { e.preventDefault(); navigate(`/category/${encodeURIComponent(cat.name)}`); }} className="group relative h-64 md:h-80 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all">
                    <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-6 w-full">
                      <h3 className="text-white font-bold text-xl drop-shadow-md">{cat.name}</h3>
                      <span className="text-[#F8C11A] text-sm font-bold flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                        Explorer <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </section>

            {/* 4. Promotional Banners */}
            <section className="py-12 bg-white border-y border-gray-200">
              <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative h-72 rounded-3xl overflow-hidden shadow-lg group cursor-pointer" onClick={() => navigate('/products')}>
                    <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80" alt="Promo Artisanat" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent group-hover:from-black/60 transition-colors"></div>
                    <div className="absolute inset-0 p-10 flex flex-col justify-center items-start">
                      <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">Jusqu'à -30%</span>
                      <h3 className="text-3xl font-black text-white mb-2">Spécial Artisanat</h3>
                      <p className="text-white/90 mb-6 max-w-xs">Décorez votre maison avec la touche marocaine authentique.</p>
                      <button className="bg-white text-gray-900 px-6 py-2 rounded-full font-bold hover:bg-[#F8C11A] transition-colors">J'en profite</button>
                    </div>
                  </div>
                  <div className="relative h-72 rounded-3xl overflow-hidden shadow-lg group cursor-pointer" onClick={() => navigate('/category/Parfum%20&%20Bakhour')}>
                    <img src="https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=800&q=80" alt="Promo Parfums" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent group-hover:from-black/60 transition-colors"></div>
                    <div className="absolute inset-0 p-10 flex flex-col justify-center items-start">
                      <span className="bg-[#00917C] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">Nouveautés</span>
                      <h3 className="text-3xl font-black text-white mb-2">Collection Parfums</h3>
                      <p className="text-white/90 mb-6 max-w-xs">L'essence de l'Orient, des parfums et bakhour de prestige.</p>
                      <button className="bg-white text-gray-900 px-6 py-2 rounded-full font-bold hover:bg-[#F8C11A] transition-colors">Découvrir</button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 5. Trending Products */}
            <section className="py-20 max-w-[1400px] mx-auto px-6 lg:px-12">
              <div className="flex justify-between items-end mb-10">
                <div>
                  <h2 className="text-4xl font-black text-gray-900 tracking-tight">Meilleures Ventes</h2>
                  <p className="text-gray-500 mt-2 text-lg">Les articles les plus appréciés par nos clients</p>
                </div>
                <button onClick={() => navigate('/products')} className="text-[#00917C] font-bold hover:text-[#F8C11A] transition-colors flex items-center gap-1">
                  Voir tout <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {trendingProducts.map((product) => (
                  <div key={product.id} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                    <div className="aspect-square relative overflow-hidden cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}>
                      <img alt={product.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" src={product.image_url}/>
                      {product.badge && (
                        <div className="absolute top-4 left-4 bg-[#F8C11A] text-[#00917C] font-bold text-xs px-3 py-1.5 rounded-full shadow-md uppercase tracking-wider">
                          {product.badge}
                        </div>
                      )}
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <p className="text-xs text-gray-400 mb-2 uppercase tracking-widest font-bold">{product.vendor}</p>
                      <h3 className="text-lg text-gray-900 font-bold mb-2 cursor-pointer hover:text-[#00917C] transition-colors line-clamp-2" onClick={() => navigate(`/product/${product.id}`)}>{product.title}</h3>
                      <div className="flex items-center gap-1 mb-4">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span key={star} className="material-symbols-outlined text-[#F8C11A] text-[16px]" style={{ fontVariationSettings: `'FILL' ${product.rating >= star ? 1 : 0}` }}>star</span>
                        ))}
                      </div>
                      <div className="flex items-end justify-between mt-auto pt-4 border-t border-gray-100">
                        <span className="text-2xl text-[#00917C] font-black">{product.price.toFixed(2)} DH</span>
                        <button 
                          onClick={(e) => { e.stopPropagation(); addToCart(product as any, 1); alert('Ajouté au panier!'); }}
                          className="bg-gray-100 text-gray-900 w-12 h-12 rounded-full flex items-center justify-center hover:bg-[#00917C] hover:text-white transition-colors shadow-sm">
                          <span className="material-symbols-outlined">add_shopping_cart</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        ) : (
          /* Vendors View */
          <section className="py-20 max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="mb-12 text-center max-w-3xl mx-auto">
              <h2 className="text-4xl font-black text-gray-900 mb-4">Nos Artisans & Boutiques</h2>
              <p className="text-xl text-gray-500">Découvrez les vendeurs vérifiés du Zamzam Mall, maîtres de l'artisanat et professionnels du commerce.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {MOCK_VENDORS.map((vendor) => (
                <div key={vendor.id} className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group">
                  <div className="h-56 w-full relative overflow-hidden">
                    <img src={vendor.banner} alt={vendor.shop_name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <div className="absolute bottom-4 left-6 flex items-center gap-2">
                      <h3 className="text-2xl font-black text-white">{vendor.shop_name}</h3>
                      <span className="material-symbols-outlined text-[#F8C11A]" title="Verified Vendor">verified</span>
                    </div>
                  </div>
                  <div className="p-8">
                    <p className="text-gray-600 mb-8 text-lg">{vendor.description}</p>
                    <button onClick={() => navigate('/products')} className="w-full bg-gray-50 text-[#00917C] border-2 border-[#00917C]/20 hover:bg-[#00917C] hover:text-white hover:border-[#00917C] py-3 rounded-xl transition-colors font-bold text-lg">
                      Visiter la Boutique
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 w-full pt-20 pb-10 border-t-4 border-[#00917C]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-md">
            <a className="text-3xl text-white font-black mb-6 block" href="#">ZAMZAM MALL</a>
            <p className="text-gray-400 mb-8 text-lg">L'expérience du grand Mall de Marrakech, chez vous. Tout pour la maison, l'artisanat et le quotidien.</p>
            <div className="flex gap-4">
              <a className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-[#F8C11A] hover:text-gray-900 transition-colors" href="#">
                <span className="material-symbols-outlined">share</span>
              </a>
              <a className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-[#F8C11A] hover:text-gray-900 transition-colors" href="#">
                <span className="material-symbols-outlined">mail</span>
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold text-xl mb-4">Liens Rapides</h4>
            <a className="text-gray-400 hover:text-[#F8C11A] transition-colors" href="#">À Propos</a>
            <a className="text-gray-400 hover:text-[#F8C11A] transition-colors" href="#">Devenir Vendeur</a>
            <a className="text-gray-400 hover:text-[#F8C11A] transition-colors" href="#">Politique de Confidentialité</a>
            <a className="text-gray-400 hover:text-[#F8C11A] transition-colors" href="#">Contact & Support</a>
          </div>
          <div className="flex flex-col gap-4 max-w-md w-full">
            <h4 className="text-white font-bold text-xl mb-4">Newsletter</h4>
            <p className="text-gray-400 mb-4">Abonnez-vous pour recevoir nos offres exclusives et découvrir les nouveaux artisans.</p>
            <div className="flex">
              <input className="px-6 py-4 rounded-l-xl bg-gray-800 text-white border-none focus:outline-none focus:ring-2 focus:ring-[#00917C] flex-1" placeholder="Votre adresse email" type="email"/>
              <button className="bg-[#00917C] text-white px-8 py-4 rounded-r-xl font-bold hover:bg-[#0c7a69] transition-colors">S'abonner</button>
            </div>
          </div>
        </div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 mt-16 pt-8 border-t border-gray-800 text-center text-gray-500">
          <p>© 2026 Zamzam Mall Marrakech. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}
