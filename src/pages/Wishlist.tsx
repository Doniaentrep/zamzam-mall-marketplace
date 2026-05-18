import TopNavBar from '../components/TopNavBar';

export default function Wishlist({ navigate }: { navigate: (path: string) => void }) {
  return (
    <div className="bg-[#f8f9fa] min-h-screen flex flex-col font-body-md">
      <TopNavBar navigate={navigate} />
      <main className="pt-32 pb-20 max-w-7xl mx-auto px-6 w-full flex-1">
        <h1 className="text-4xl font-black text-gray-900 mb-8">Ma Wishlist</h1>
        <div className="bg-white rounded-2xl p-16 shadow-sm border border-gray-100 text-center flex flex-col items-center justify-center">
          <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">favorite_border</span>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Votre wishlist est vide</h2>
          <p className="text-gray-500 mb-6 max-w-md">Explorez nos rayons et sauvegardez vos articles préférés pour les retrouver plus tard.</p>
          <button onClick={() => navigate('/')} className="bg-[#00917C] hover:bg-[#0c7a69] text-white px-8 py-3 rounded-full font-bold transition-colors">
            Continuer mes achats
          </button>
        </div>
      </main>
    </div>
  );
}
