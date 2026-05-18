import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';

interface TopNavBarProps {
  navigate: (path: string) => void;
}

export default function TopNavBar({ navigate }: TopNavBarProps) {
  const { cartCount } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate('/products');
    }
  };

  const categories = [
    'Parfum & Bakhour',
    'Cuisine & Art de la Table',
    'Électroménager',
    'Décoration & Maison',
    'Bijoux & Luxe',
    'Hygiène & Entretien',
    'Bricolage & Outils',
  ];

  return (
    <>
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0f8b72] shadow-xl py-2' : 'bg-[#10917a] py-4'}`}>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-12">
            
            {/* Left Section: Mobile Hamburger, Logo & Categories */}
            <div className="flex items-center gap-4 lg:gap-8">
              <button 
                onClick={() => setIsMenuOpen(true)} 
                className="md:hidden text-white hover:text-[#f8c21a] transition-colors p-2 -ml-2"
              >
                <span className="material-symbols-outlined text-[28px]">menu</span>
              </button>
              
              <a href="#" onClick={(e) => { e.preventDefault(); navigate('/'); }} className="flex-shrink-0 flex items-center gap-2 group">
                {/* Zamzam Mall Logo — inline SVG (always renders, no file dependency) */}
                <div className="h-10 w-10 sm:h-11 sm:w-11 flex-shrink-0 rounded-lg overflow-hidden group-hover:ring-2 ring-[#f8c21a] transition-all shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="w-full h-full">
                    <rect width="100" height="100" fill="#00917C"/>
                    {/* Roof chevron */}
                    <polyline points="22,52 50,28 78,52" fill="none" stroke="#F8C11A" stroke-width="5.5" strokeLinejoin="round" strokeLinecap="round"/>
                    {/* Top shelf bar */}
                    <polyline points="28,56 72,56 72,64 28,64" fill="none" stroke="#F8C11A" stroke-width="4.5" strokeLinecap="round" strokeLinejoin="round"/>
                    {/* Bottom shelf bar */}
                    <polyline points="72,64 72,72 28,72 28,80 72,80" fill="none" stroke="#F8C11A" stroke-width="4.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="hidden sm:flex flex-col">
                  <span className="text-white font-black text-[17px] leading-none tracking-tight group-hover:text-[#f8c21a] transition-colors">ZAMZAM MALL</span>
                  <span className="text-white/80 font-medium text-[10px] leading-tight tracking-wider uppercase mt-1">Tout pour votre chez-vous</span>
                </div>
              </a>
              
              <div className="hidden md:flex relative group ml-2">
                <button className="flex items-center gap-1 text-white font-medium hover:text-[#f8c21a] transition-colors py-2">
                  <span className="material-symbols-outlined text-[22px]">grid_view</span>
                  Rayons
                  <span className="material-symbols-outlined text-[18px] group-hover:rotate-180 transition-transform">expand_more</span>
                </button>
                {/* Dropdown Menu */}
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                  <div className="p-2 flex flex-col gap-1">
                    {categories.map(cat => (
                      <a key={cat} href="#" onClick={(e) => { e.preventDefault(); navigate(`/category/${encodeURIComponent(cat)}`); }} className="px-4 py-3 text-sm text-gray-700 hover:bg-[#10917a]/10 hover:text-[#10917a] font-bold rounded-lg transition-colors">{cat}</a>
                    ))}
                    <div className="border-t border-gray-100 my-1"></div>
                    <a href="#" onClick={(e) => { e.preventDefault(); navigate('/products'); }} className="px-4 py-3 text-sm text-[#00917C] hover:bg-[#10917a]/10 font-bold rounded-lg transition-colors flex justify-between items-center">
                      Voir tout <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Center Section: Search Bar */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8 xl:mx-16">
              <div className="relative w-full group">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearch}
                  placeholder="Rechercher un produit, une marque..." 
                  className="w-full bg-black/10 border border-white/20 text-white placeholder-white/80 rounded-full py-2.5 pl-12 pr-4 focus:outline-none focus:bg-white focus:text-[#10917a] focus:placeholder-gray-400 focus:ring-4 focus:ring-[#f8c21a]/50 transition-all shadow-inner"
                />
                <span className="material-symbols-outlined absolute left-4 top-2.5 text-white/80 group-focus-within:text-[#10917a] transition-colors text-[22px]">search</span>
              </div>
            </div>

            {/* Right Section: Icons & Action Button */}
            <div className="flex items-center gap-2 sm:gap-4">
              <button onClick={() => navigate('/products')} className="md:hidden text-white hover:text-[#f8c21a] transition-colors p-2">
                <span className="material-symbols-outlined text-[26px]">search</span>
              </button>
              
              <button onClick={() => navigate('/account')} className="hidden md:flex text-white hover:text-[#f8c21a] transition-colors p-2 flex-col items-center gap-0.5">
                <span className="material-symbols-outlined text-[24px]">person</span>
                <span className="text-[10px] uppercase font-bold tracking-widest hidden xl:block opacity-90">Compte</span>
              </button>
              
              <button onClick={() => navigate('/wishlist')} className="hidden md:flex text-white hover:text-[#f8c21a] transition-colors p-2 flex-col items-center gap-0.5">
                <span className="material-symbols-outlined text-[24px]">favorite</span>
                <span className="text-[10px] uppercase font-bold tracking-widest hidden xl:block opacity-90">Wishlist</span>
              </button>
              
              <button onClick={() => navigate('/cart')} className="relative text-white hover:text-[#f8c21a] transition-colors p-2 flex-col items-center gap-0.5 group">
                <span className="material-symbols-outlined text-[24px]">shopping_cart</span>
                <span className="text-[10px] uppercase font-bold tracking-widest hidden xl:block opacity-90">Panier</span>
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 xl:right-3 bg-[#f8c21a] text-[#10917a] text-[10px] font-black h-[18px] w-[18px] rounded-full flex items-center justify-center shadow-md animate-in zoom-in group-hover:scale-110 transition-transform">
                    {cartCount}
                  </span>
                )}
              </button>

              <div className="hidden lg:block w-px h-8 bg-white/20 mx-2"></div>

              <button onClick={() => navigate('/sell')} className="hidden md:flex items-center gap-1.5 bg-[#f8c21a] hover:bg-[#ffe16b] text-[#10917a] px-5 py-2.5 rounded-full font-bold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 border border-[#f8c21a]/20">
                <span className="material-symbols-outlined text-[20px]">storefront</span>
                Vendre
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm md:hidden">
          <div className="absolute top-0 left-0 w-[80%] h-full bg-white shadow-2xl flex flex-col">
            <div className="p-4 bg-[#10917a] text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg overflow-hidden flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="w-full h-full">
                    <rect width="100" height="100" fill="#00917C"/>
                    <polyline points="22,52 50,28 78,52" fill="none" stroke="#F8C11A" strokeWidth="5.5" strokeLinejoin="round" strokeLinecap="round"/>
                    <polyline points="28,56 72,56 72,64 28,64" fill="none" stroke="#F8C11A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <polyline points="72,64 72,72 28,72 28,80 72,80" fill="none" stroke="#F8C11A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <div className="font-black text-base tracking-tight leading-none">ZAMZAM MALL</div>
                  <div className="text-white/70 text-[9px] tracking-wider uppercase mt-0.5">Tout pour votre chez-vous</div>
                </div>
              </div>
              <button onClick={() => setIsMenuOpen(false)} className="p-2 hover:bg-black/20 rounded-full transition-colors flex items-center justify-center">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
              <button onClick={() => { setIsMenuOpen(false); navigate('/'); }} className="w-full flex items-center gap-4 text-gray-700 hover:text-[#10917a] hover:bg-[#10917a]/10 p-4 rounded-xl transition-all font-bold text-lg">
                <span className="material-symbols-outlined">home</span>
                Accueil
              </button>
              <button onClick={() => { setIsMenuOpen(false); navigate('/account'); }} className="w-full flex items-center gap-4 text-gray-700 hover:text-[#10917a] hover:bg-[#10917a]/10 p-4 rounded-xl transition-all font-bold text-lg">
                <span className="material-symbols-outlined">person</span>
                Mon Compte
              </button>
              <button onClick={() => { setIsMenuOpen(false); navigate('/wishlist'); }} className="w-full flex items-center gap-4 text-gray-700 hover:text-[#10917a] hover:bg-[#10917a]/10 p-4 rounded-xl transition-all font-bold text-lg">
                <span className="material-symbols-outlined">favorite</span>
                Ma Wishlist
              </button>
              <button onClick={() => { setIsMenuOpen(false); navigate('/cart'); }} className="w-full flex items-center gap-4 text-gray-700 hover:text-[#10917a] hover:bg-[#10917a]/10 p-4 rounded-xl transition-all font-bold text-lg">
                <span className="material-symbols-outlined">shopping_cart</span>
                Mon Panier
              </button>
              
              <div className="border-t border-gray-100 my-4"></div>
              <h3 className="text-gray-400 font-bold uppercase tracking-widest text-xs px-4 mb-2 text-left">Rayons</h3>
              
              {categories.map(cat => (
                <button key={cat} onClick={() => { setIsMenuOpen(false); navigate(`/category/${encodeURIComponent(cat)}`); }} className="w-full flex items-center gap-4 text-gray-600 hover:text-[#10917a] hover:bg-[#10917a]/10 p-3 px-4 rounded-xl transition-all font-medium text-left">
                  {cat}
                </button>
              ))}

              <div className="mt-auto pt-8">
                <button onClick={() => { setIsMenuOpen(false); navigate('/sell'); }} className="w-full flex justify-center items-center gap-2 bg-[#f8c21a] text-[#10917a] p-4 rounded-xl transition-all font-black shadow-md">
                  <span className="material-symbols-outlined">storefront</span>
                  Devenir Vendeur
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
