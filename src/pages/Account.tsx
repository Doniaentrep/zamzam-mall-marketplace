import TopNavBar from '../components/TopNavBar';

export default function Account({ navigate }: { navigate: (path: string) => void }) {
  return (
    <div className="bg-[#f8f9fa] min-h-screen flex flex-col font-body-md">
      <TopNavBar navigate={navigate} />
      <main className="pt-32 pb-20 max-w-7xl mx-auto px-6 w-full flex-1">
        <h1 className="text-4xl font-black text-gray-900 mb-8">Mon Compte</h1>
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex items-center gap-6">
          <div className="w-24 h-24 bg-[#00917C]/10 rounded-full flex items-center justify-center text-[#00917C]">
            <span className="material-symbols-outlined text-4xl">person</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Bienvenue, Client</h2>
            <p className="text-gray-500">client@zamzammall.com</p>
            <button className="mt-4 bg-[#00917C] text-white px-6 py-2 rounded-lg font-bold">Modifier le profil</button>
          </div>
        </div>
        
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow">
            <span className="material-symbols-outlined text-3xl text-[#00917C] mb-4">local_shipping</span>
            <h3 className="font-bold text-lg mb-2">Mes Commandes</h3>
            <p className="text-gray-500 text-sm">Suivre, retourner ou acheter à nouveau</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow" onClick={() => navigate('/wishlist')}>
            <span className="material-symbols-outlined text-3xl text-[#00917C] mb-4">favorite</span>
            <h3 className="font-bold text-lg mb-2">Ma Wishlist</h3>
            <p className="text-gray-500 text-sm">Vos produits sauvegardés</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow">
            <span className="material-symbols-outlined text-3xl text-[#00917C] mb-4">settings</span>
            <h3 className="font-bold text-lg mb-2">Paramètres</h3>
            <p className="text-gray-500 text-sm">Sécurité et préférences</p>
          </div>
        </div>
      </main>
    </div>
  );
}
