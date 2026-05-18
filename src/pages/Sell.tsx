import TopNavBar from '../components/TopNavBar';

export default function Sell({ navigate }: { navigate: (path: string) => void }) {
  return (
    <div className="bg-[#f8f9fa] min-h-screen flex flex-col font-body-md">
      <TopNavBar navigate={navigate} />
      <main className="pt-24 pb-20 flex-1 w-full">
        <section className="bg-[#00917C] py-20 px-6 text-center text-white">
          <div className="max-w-3xl mx-auto">
            <span className="bg-[#F8C11A] text-[#00917C] px-4 py-1 rounded-full font-bold text-sm uppercase tracking-wider mb-6 inline-block">Devenir Vendeur</span>
            <h1 className="text-5xl font-black mb-6">Vendez sur Zamzam Mall</h1>
            <p className="text-xl opacity-90 mb-10">Rejoignez la plus grande place de marché du Maroc et développez votre activité en ligne en toute simplicité.</p>
            <button onClick={() => navigate('/dashboard')} className="bg-[#F8C11A] text-[#00917C] px-8 py-4 rounded-full font-black text-lg hover:bg-white transition-colors shadow-xl">
              Accéder au Tableau de Bord
            </button>
          </div>
        </section>
        
        <section className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="text-3xl font-black text-center mb-12">Pourquoi vendre avec nous ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
              <span className="material-symbols-outlined text-5xl text-[#00917C] mb-4">visibility</span>
              <h3 className="font-bold text-xl mb-4">Visibilité Nationale</h3>
              <p className="text-gray-500">Atteignez des millions de clients potentiels partout au Maroc.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
              <span className="material-symbols-outlined text-5xl text-[#00917C] mb-4">support_agent</span>
              <h3 className="font-bold text-xl mb-4">Support Dedié</h3>
              <p className="text-gray-500">Une équipe à votre écoute pour vous aider à booster vos ventes.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
              <span className="material-symbols-outlined text-5xl text-[#00917C] mb-4">payments</span>
              <h3 className="font-bold text-xl mb-4">Paiements Sécurisés</h3>
              <p className="text-gray-500">Recevez votre argent rapidement et en toute sécurité.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
