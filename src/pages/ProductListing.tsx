import { useState } from 'react';
import { useCart } from '../context/CartContext';
import TopNavBar from '../components/TopNavBar';
import { ALL_PRODUCTS } from '../data/products';

// Re-export for ProductDetail backward compat
export const MOCK_LISTING_PRODUCTS = ALL_PRODUCTS;

const ITEMS_PER_PAGE = 12;

export default function ProductListing({ navigate, category = 'All' }: { navigate: (path: string) => void; category?: string }) {
  const { addToCart } = useCart();
  const [selectedVendors, setSelectedVendors] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('Pertinence');
  const [page, setPage] = useState(1);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const toggleVendor = (v: string) =>
    setSelectedVendors(prev => prev.includes(v) ? prev.filter(x => x !== v) : [...prev, v]);

  const clearFilters = () => { setSelectedVendors([]); setMinRating(0); setMinPrice(''); setMaxPrice(''); setSortBy('Pertinence'); setPage(1); };

  let products = category && category !== 'All'
    ? ALL_PRODUCTS.filter(p => p.category.toLowerCase() === category.toLowerCase())
    : ALL_PRODUCTS;

  products = products.filter(p => {
    const vOk = selectedVendors.length === 0 || selectedVendors.includes(p.vendor);
    const rOk = p.rating >= minRating;
    const pMin = minPrice === '' ? 0 : Number(minPrice);
    const pMax = maxPrice === '' ? Infinity : Number(maxPrice);
    return vOk && rOk && p.price >= pMin && p.price <= pMax;
  });

  if (sortBy === 'Prix: Croissant') products = [...products].sort((a, b) => a.price - b.price);
  else if (sortBy === 'Prix: Décroissant') products = [...products].sort((a, b) => b.price - a.price);
  else if (sortBy === 'Mieux Notés') products = [...products].sort((a, b) => b.rating - a.rating);

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
  const displayed = products.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  return (
    <div className="bg-[#f8f9fa] min-h-screen flex flex-col">
      <TopNavBar navigate={navigate} />

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[999] bg-[#00917C] text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-2 animate-bounce">
          <span className="material-symbols-outlined text-sm">check_circle</span>
          {toast}
        </div>
      )}

      <main className="flex-grow pt-28 pb-16 px-4 max-w-[1400px] mx-auto w-full">
        {/* Header */}
        <div className="mb-6">
          <nav className="text-sm text-gray-500 mb-3 flex items-center gap-1">
            <button onClick={() => navigate('/')} className="hover:text-[#00917C]">Accueil</button>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <span className="text-gray-900 font-medium">{category === 'All' ? 'Tous les produits' : category}</span>
          </nav>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b pb-4">
            <div>
              <h1 className="text-3xl font-black text-gray-900">{category === 'All' ? 'Tous les produits' : category}</h1>
              <p className="text-gray-500 mt-1">{products.length} produit{products.length > 1 ? 's' : ''} trouvé{products.length > 1 ? 's' : ''}</p>
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs text-gray-500 uppercase tracking-widest font-bold" htmlFor="sort">Trier:</label>
              <select id="sort" value={sortBy} onChange={e => { setSortBy(e.target.value); setPage(1); }}
                className="border border-gray-200 bg-white text-gray-800 rounded-lg p-2 text-sm outline-none focus:ring-2 focus:ring-[#00917C]">
                <option>Pertinence</option>
                <option>Prix: Croissant</option>
                <option>Prix: Décroissant</option>
                <option>Mieux Notés</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex gap-6 flex-col lg:flex-row">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-60 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sticky top-24">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-black text-gray-900 text-lg">Filtres</h2>
                <button onClick={clearFilters} className="text-xs text-[#00917C] font-bold hover:underline">Effacer</button>
              </div>

              {/* Price */}
              <div className="mb-5 pb-5 border-b border-gray-100">
                <h3 className="font-bold text-sm text-gray-700 mb-3">Prix (DH)</h3>
                <div className="flex items-center gap-2">
                  <input type="number" placeholder="Min" value={minPrice} onChange={e => { setMinPrice(e.target.value); setPage(1); }}
                    className="w-full border border-gray-200 rounded-lg p-2 text-sm outline-none focus:ring-2 focus:ring-[#00917C]" />
                  <span className="text-gray-400">–</span>
                  <input type="number" placeholder="Max" value={maxPrice} onChange={e => { setMaxPrice(e.target.value); setPage(1); }}
                    className="w-full border border-gray-200 rounded-lg p-2 text-sm outline-none focus:ring-2 focus:ring-[#00917C]" />
                </div>
              </div>

              {/* Vendor */}
              <div className="mb-5 pb-5 border-b border-gray-100">
                <h3 className="font-bold text-sm text-gray-700 mb-3">Vendeur</h3>
                {['Zamzam Mall', 'Brico Zamzam'].map(v => (
                  <label key={v} className="flex items-center gap-2 mb-2 cursor-pointer">
                    <input type="checkbox" checked={selectedVendors.includes(v)} onChange={() => { toggleVendor(v); setPage(1); }}
                      className="w-4 h-4 accent-[#00917C]" />
                    <span className="text-sm text-gray-600">{v}</span>
                  </label>
                ))}
              </div>

              {/* Rating */}
              <div>
                <h3 className="font-bold text-sm text-gray-700 mb-3">Notes</h3>
                {[4, 3, 2, 1].map(s => (
                  <label key={s} className="flex items-center gap-2 mb-2 cursor-pointer">
                    <input type="radio" name="rating" checked={minRating === s} onChange={() => { setMinRating(s); setPage(1); }}
                      className="w-4 h-4 accent-[#00917C]" />
                    <div className="flex text-[#F8C11A] text-sm">{'★'.repeat(s)}{'☆'.repeat(5 - s)}</div>
                    <span className="text-xs text-gray-500">& Plus</span>
                  </label>
                ))}
                <label className="flex items-center gap-2 mt-2 cursor-pointer">
                  <input type="radio" name="rating" checked={minRating === 0} onChange={() => { setMinRating(0); setPage(1); }}
                    className="w-4 h-4 accent-[#00917C]" />
                  <span className="text-sm text-gray-600">Toutes les notes</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-grow">
            {displayed.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center bg-white rounded-2xl border border-gray-100">
                <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">search_off</span>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun produit trouvé</h3>
                <p className="text-gray-500 mb-6">Essayez d'ajuster vos filtres.</p>
                <button onClick={clearFilters} className="bg-[#00917C] text-white px-6 py-2 rounded-full font-bold hover:bg-[#007a68] transition-colors">
                  Effacer les filtres
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                  {displayed.map(product => (
                    <div key={product.id} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
                      onClick={() => navigate(`/product/${product.id}`)}>
                      <div className="relative aspect-square overflow-hidden bg-gray-50">
                        <img
                          src={product.image_url}
                          alt={product.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={e => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=600&q=80'; }}
                        />
                        {product.badge && (
                          <span className="absolute top-2 left-2 bg-[#F8C11A] text-[#00917C] text-xs font-black px-2 py-0.5 rounded-full uppercase tracking-wide shadow">
                            {product.badge}
                          </span>
                        )}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <span className="bg-white text-[#00917C] text-xs font-bold px-3 py-1.5 rounded-full shadow flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">visibility</span> Voir
                          </span>
                        </div>
                      </div>
                      <div className="p-3 flex flex-col flex-1">
                        <p className="text-[10px] font-bold text-[#00917C] uppercase tracking-widest mb-1">{product.vendor}</p>
                        <h3 className="text-sm font-bold text-gray-900 line-clamp-2 mb-1 leading-snug">{product.title}</h3>
                        <div className="flex items-center gap-1 mb-2 text-[#F8C11A] text-xs">
                          {'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}
                          <span className="text-gray-400 text-[10px]">({product.reviews})</span>
                        </div>
                        <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
                          <span className="text-base font-black text-gray-900">{product.price.toFixed(0)} <span className="text-xs font-bold text-[#00917C]">DH</span></span>
                          <button
                            onClick={e => { e.stopPropagation(); addToCart(product, 1); showToast(`"${product.title.substring(0, 20)}..." ajouté !`); }}
                            className="bg-[#00917C] text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#007a68] hover:scale-110 transition-all shadow">
                            <span className="material-symbols-outlined text-sm">add</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-8 flex justify-center items-center gap-2">
                    <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                      className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-100 disabled:opacity-40 transition-colors">
                      <span className="material-symbols-outlined">chevron_left</span>
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                      <button key={n} onClick={() => setPage(n)}
                        className={`w-10 h-10 rounded-xl font-bold transition-all ${n === page ? 'bg-[#00917C] text-white shadow' : 'border border-gray-200 text-gray-700 hover:bg-gray-100'}`}>
                        {n}
                      </button>
                    ))}
                    <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                      className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-100 disabled:opacity-40 transition-colors">
                      <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-100 py-10">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-bold text-[#00917C]">Zamzam Mall & Brico Zamzam © 2024</p>
          <div className="flex gap-6 text-sm text-gray-500">
            {['À propos', 'Contact', 'Livraison', 'Politique de retour'].map(l => (
              <a key={l} href="#" className="hover:text-[#00917C] transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
