import TopNavBar from '../components/TopNavBar';
import { useCart } from '../context/CartContext';

export default function CartPage({ navigate }: { navigate: (path: string) => void }) {
  const { cartItems, cartTotal, updateQuantity, removeFromCart } = useCart();

  return (
    <div className="bg-[#f8f9fa] min-h-screen flex flex-col font-body-md">
      <TopNavBar navigate={navigate} />
      <main className="pt-32 pb-20 max-w-7xl mx-auto px-6 w-full flex-1">
        <h1 className="text-4xl font-black text-gray-900 mb-8">Mon Panier</h1>
        
        {cartItems.length === 0 ? (
          <div className="bg-white rounded-2xl p-16 shadow-sm border border-gray-100 text-center flex flex-col items-center justify-center">
            <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">shopping_cart</span>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Votre panier est vide</h2>
            <p className="text-gray-500 mb-6">Il est temps de le remplir avec des articles incroyables.</p>
            <button onClick={() => navigate('/')} className="bg-[#00917C] hover:bg-[#0c7a69] text-white px-8 py-3 rounded-full font-bold transition-colors">
              Découvrir nos produits
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-6">
                  <img src={item.image_url} alt={item.title} className="w-24 h-24 object-cover rounded-lg" />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-900">{item.title}</h3>
                    <p className="text-[#00917C] font-black">{item.price.toFixed(2)} DH</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-gray-200 rounded-lg">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 hover:bg-gray-50 text-gray-600">
                        <span className="material-symbols-outlined text-sm">remove</span>
                      </button>
                      <span className="px-4 font-bold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 hover:bg-gray-50 text-gray-600">
                        <span className="material-symbols-outlined text-sm">add</span>
                      </button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors">
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm h-fit">
              <h3 className="text-xl font-black text-gray-900 mb-6">Résumé de la commande</h3>
              <div className="flex justify-between mb-4 text-gray-600">
                <span>Sous-total</span>
                <span className="font-bold text-gray-900">{cartTotal.toFixed(2)} DH</span>
              </div>
              <div className="flex justify-between mb-6 text-gray-600">
                <span>Livraison</span>
                <span className="text-sm">Calculée à la caisse</span>
              </div>
              <div className="border-t border-gray-100 pt-6 flex justify-between mb-8">
                <span className="text-lg font-bold">Total estimé</span>
                <span className="text-2xl font-black text-[#00917C]">{cartTotal.toFixed(2)} DH</span>
              </div>
              <button onClick={() => navigate('/checkout')} className="w-full bg-[#F8C11A] text-[#00917C] py-4 rounded-xl font-black text-lg hover:bg-[#ffe16b] transition-colors shadow-md">
                Passer à la caisse
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
