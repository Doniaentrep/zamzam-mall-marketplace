import { useState, useRef } from 'react';

type Tab = 'dashboard' | 'collections' | 'commissions' | 'insights' | 'campaigns' | 'preferences';

const NAV_ITEMS: { id: Tab; label: string; icon: string }[] = [
  { id: 'dashboard',   label: 'Dashboard',    icon: 'home' },
  { id: 'collections', label: 'Collections',  icon: 'inventory_2' },
  { id: 'commissions', label: 'Commissions',  icon: 'receipt_long' },
  { id: 'insights',    label: 'Insights',     icon: 'analytics' },
  { id: 'campaigns',   label: 'Campaigns',    icon: 'campaign' },
];

/* ---------- sub-views ---------- */
/* ---------- Professional Sales Chart ---------- */
const CHART_DATA = [
  { day: 'Lun', value: 3200 },
  { day: 'Mar', value: 4800 },
  { day: 'Mer', value: 3900 },
  { day: 'Jeu', value: 6200 },
  { day: 'Ven', value: 5400 },
  { day: 'Sam', value: 8100 },
  { day: 'Dim', value: 7300 },
];

function SalesChart() {
  const [tooltip, setTooltip] = useState<{ x: number; y: number; day: string; value: number } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const W = 600; const H = 260;
  const padL = 56; const padR = 24; const padT = 20; const padB = 40;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;

  const maxVal = Math.max(...CHART_DATA.map(d => d.value));
  const minVal = 0;
  const range = maxVal - minVal;

  const px = (i: number) => padL + (i / (CHART_DATA.length - 1)) * chartW;
  const py = (v: number) => padT + chartH - ((v - minVal) / range) * chartH;

  // Smooth bezier path
  const points = CHART_DATA.map((d, i) => ({ x: px(i), y: py(d.value) }));
  const pathD = points.reduce((acc, pt, i) => {
    if (i === 0) return `M ${pt.x},${pt.y}`;
    const prev = points[i - 1];
    const cpx = (prev.x + pt.x) / 2;
    return `${acc} C ${cpx},${prev.y} ${cpx},${pt.y} ${pt.x},${pt.y}`;
  }, '');
  const areaD = `${pathD} L ${points[points.length - 1].x},${padT + chartH} L ${padL},${padT + chartH} Z`;

  const yTicks = [0, 2000, 4000, 6000, 8000];

  return (
    <div className="relative w-full" style={{ paddingBottom: '44%' }}>
      <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full" onMouseLeave={() => setTooltip(null)}>
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2D8A5E" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#2D8A5E" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Grid lines + Y labels */}
        {yTicks.map(tick => {
          const y = py(tick);
          return (
            <g key={tick}>
              <line x1={padL} y1={y} x2={W - padR} y2={y} stroke="#E5E7EB" strokeWidth="1" strokeDasharray={tick === 0 ? '0' : '4 3'} />
              <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="11" fill="#9CA3AF" fontFamily="Inter,sans-serif">
                {tick === 0 ? '0' : `${(tick / 1000).toFixed(0)}k`}
              </text>
            </g>
          );
        })}

        {/* Area fill */}
        <path d={areaD} fill="url(#areaGrad)" />

        {/* Line */}
        <path d={pathD} fill="none" stroke="#2D8A5E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* X labels + data points */}
        {CHART_DATA.map((d, i) => {
          const x = px(i); const y = py(d.value);
          return (
            <g key={d.day}>
              <text x={x} y={H - 8} textAnchor="middle" fontSize="11" fill="#9CA3AF" fontFamily="Inter,sans-serif">{d.day}</text>
              {/* Hover target */}
              <rect
                x={x - 18} y={padT} width={36} height={chartH}
                fill="transparent"
                onMouseEnter={() => setTooltip({ x, y, day: d.day, value: d.value })}
              />
              {/* Dot */}
              <circle cx={x} cy={y} r={tooltip?.day === d.day ? 5 : 3.5}
                fill={tooltip?.day === d.day ? '#2D8A5E' : '#fff'}
                stroke="#2D8A5E" strokeWidth="2"
                style={{ transition: 'r 0.15s' }}
              />
            </g>
          );
        })}
      </svg>

      {/* Floating tooltip */}
      {tooltip && (
        <div
          className="absolute z-10 bg-gray-900 text-white text-xs rounded-lg px-3 py-2 shadow-xl pointer-events-none"
          style={{
            left: `${(tooltip.x / W) * 100}%`,
            top: `${((tooltip.y - 36) / H) * 100}%`,
            transform: 'translateX(-50%)',
            whiteSpace: 'nowrap',
          }}
        >
          <div className="font-bold text-[#4DB87A]">{tooltip.day}</div>
          <div>{tooltip.value.toLocaleString()} DH</div>
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-1.5 w-3 h-3 bg-gray-900 rotate-45" />
        </div>
      )}
    </div>
  );
}

function DashboardView() {

  return (
    <>
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Total Sales',    value: '45,230 DH', icon: 'payments',       bg: 'bg-emerald-pale', color: 'text-emerald-primary', badge: '+12.5%' },
          { label: 'Active Orders',  value: '142',       icon: 'local_shipping', bg: 'bg-gold-pale',    color: 'text-[#B08A2E]',       badge: '+8.2%'  },
          { label: 'Live Products',  value: '38',        icon: 'inventory_2',    bg: 'bg-gray-100',     color: 'text-gray-600',        badge: null     },
          { label: 'Store Rating',   value: '4.8 / 5',  icon: 'star',           bg: 'bg-gold-pale',    color: 'text-[#B08A2E]',       badge: '1.2k reviews' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className={`${s.bg} ${s.color} p-2 rounded-md`}>
                <span className="material-symbols-outlined">{s.icon}</span>
              </div>
              {s.badge && <span className="text-emerald-primary font-bold text-xs bg-emerald-pale/50 px-2 py-1 rounded-full">{s.badge}</span>}
            </div>
            <p className="text-sm text-gray-500 mb-1">{s.label}</p>
            <h3 className="text-2xl font-black text-gray-900">{s.value}</h3>
          </div>
        ))}
      </div>

      {/* Charts + Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900">Sales Overview</h3>
            <select className="border border-gray-200 text-gray-600 rounded-md text-sm py-1 px-3 outline-none focus:ring-2 focus:ring-[#2D8A5E]/20">
              <option>Last 7 Days</option><option>Last 30 Days</option><option>This Year</option>
            </select>
          </div>
          <SalesChart />
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-900">Recent Orders</h3>
            <a href="#" className="text-[#2D8A5E] text-sm font-bold hover:underline">View All</a>
          </div>
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b border-gray-100 text-xs text-gray-400 uppercase tracking-wider">
              <th className="pb-2 font-bold">Order</th><th className="pb-2 font-bold">Status</th><th className="pb-2 font-bold text-right">Total</th>
            </tr></thead>
            <tbody>
              {[
                { id:'#ZM-8492', status:'Processing', color:'bg-gold-pale text-[#92400E] border-[#D4A843]/20' },
                { id:'#ZM-8491', status:'Shipped',    color:'bg-emerald-pale text-[#1E5C3F] border-[#2D8A5E]/20' },
                { id:'#ZM-8490', status:'Delivered',  color:'bg-emerald-pale text-[#1E5C3F] border-[#2D8A5E]/20' },
                { id:'#ZM-8489', status:'Cancelled',  color:'bg-gray-100 text-gray-500 border-gray-200' },
              ].map((o) => (
                <tr key={o.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="py-3 font-medium">{o.id}</td>
                  <td className="py-3"><span className={`${o.color} border px-2 py-0.5 rounded-full text-[11px] font-bold`}>{o.status}</span></td>
                  <td className="py-3 text-right font-bold">—</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function CollectionsView() {
  return (
    <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center">
      <span className="material-symbols-outlined text-5xl text-[#2D8A5E] mb-4 block">inventory_2</span>
      <h3 className="text-xl font-bold text-gray-900 mb-2">Manage Your Collections</h3>
      <p className="text-gray-500 mb-6">Add, edit, and manage all your product listings here.</p>
      <button className="bg-[#2D8A5E] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#1E5C3F] transition-colors">
        + Add New Product
      </button>
    </div>
  );
}

function CommissionsView() {
  return (
    <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
      <h3 className="text-xl font-bold text-gray-900 mb-6">Commission Breakdown</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Available Balance', value: '12,450 DH', color: 'text-[#2D8A5E]' },
          { label: 'Pending Payout',    value: '3,200 DH',  color: 'text-[#D4A843]' },
          { label: 'Total Earned',      value: '45,230 DH', color: 'text-gray-900'  },
        ].map((s) => (
          <div key={s.label} className="bg-gray-50 rounded-xl p-5 border border-gray-100">
            <p className="text-sm text-gray-500 mb-1">{s.label}</p>
            <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>
      <button className="mt-6 bg-[#D4A843] text-gray-900 px-6 py-3 rounded-lg font-bold hover:bg-[#B08A2E] transition-colors">
        Request Payout
      </button>
    </div>
  );
}

function InsightsView() {
  return (
    <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center">
      <span className="material-symbols-outlined text-5xl text-[#2D8A5E] mb-4 block">analytics</span>
      <h3 className="text-xl font-bold text-gray-900 mb-2">Store Insights</h3>
      <p className="text-gray-500">Detailed analytics and performance reports will appear here.</p>
    </div>
  );
}

function CampaignsView() {
  return (
    <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center">
      <span className="material-symbols-outlined text-5xl text-[#2D8A5E] mb-4 block">campaign</span>
      <h3 className="text-xl font-bold text-gray-900 mb-2">Marketing Campaigns</h3>
      <p className="text-gray-500 mb-6">Create promotions, coupons, and featured listings.</p>
      <button className="bg-[#2D8A5E] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#1E5C3F] transition-colors">
        + New Campaign
      </button>
    </div>
  );
}

function PreferencesView() {
  return (
    <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
      <h3 className="text-xl font-bold text-gray-900 mb-6">Store Preferences</h3>
      <div className="space-y-4 max-w-lg">
        {['Store Name', 'Contact Email', 'Phone Number', 'Bank Account (RIB)'].map((field) => (
          <div key={field}>
            <label className="block text-sm font-semibold text-gray-700 mb-1">{field}</label>
            <input className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2D8A5E]/30 focus:border-[#2D8A5E]" placeholder={`Enter ${field.toLowerCase()}`} />
          </div>
        ))}
        <button className="bg-[#2D8A5E] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#1E5C3F] transition-colors">Save Changes</button>
      </div>
    </div>
  );
}

/* ---------- main component ---------- */
export default function VendorDashboard({ navigate }: { navigate: (path: string) => void }) {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const TITLES: Record<Tab, string> = {
    dashboard: 'Artisan Portal', collections: 'My Collections',
    commissions: 'Commissions & Payouts', insights: 'Store Insights',
    campaigns: 'Marketing Campaigns', preferences: 'Preferences',
  };

  const renderView = () => {
    switch (activeTab) {
      case 'dashboard':   return <DashboardView />;
      case 'collections': return <CollectionsView />;
      case 'commissions': return <CommissionsView />;
      case 'insights':    return <InsightsView />;
      case 'campaigns':   return <CampaignsView />;
      case 'preferences': return <PreferencesView />;
    }
  };

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="mb-8 px-2 pt-2">
        <button onClick={() => navigate('/')} className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-lg bg-[#2D8A5E] flex items-center justify-center text-white font-black text-lg shadow">Z</div>
          <div className="text-left">
            <div className="text-sm font-black text-gray-900 group-hover:text-[#2D8A5E] transition-colors leading-none">ZAMZAM MALL</div>
            <div className="text-[10px] text-gray-400 uppercase tracking-wider mt-0.5">Vendor Portal</div>
          </div>
        </button>

        <div className="mt-6 flex items-center gap-3 bg-gray-50 rounded-xl p-3 border border-gray-100">
          <div className="w-10 h-10 rounded-full bg-[#2D8A5E] flex items-center justify-center text-white font-bold text-sm shadow-sm">A</div>
          <div>
            <p className="text-sm font-bold text-gray-900">Welcome, Artisan</p>
            <p className="text-xs text-gray-400 uppercase tracking-widest">Premium Partner</p>
          </div>
        </div>
      </div>

      {/* Nav items */}
      <ul className="flex-1 space-y-1 px-2">
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <li key={item.id}>
              <button
                onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 border-l-4 ${
                  isActive
                    ? 'bg-[#E8F5EE] text-[#1E5C3F] border-[#2D8A5E] shadow-sm'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 border-transparent'
                }`}
              >
                <span className="material-symbols-outlined text-xl" style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}>{item.icon}</span>
                {item.label}
              </button>
            </li>
          );
        })}
      </ul>

      {/* Footer */}
      <div className="mt-auto pt-4 border-t border-gray-100 px-2 space-y-1 pb-4">
        <button
          onClick={() => { setActiveTab('preferences'); setSidebarOpen(false); }}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all border-l-4 ${
            activeTab === 'preferences'
              ? 'bg-[#E8F5EE] text-[#1E5C3F] border-[#2D8A5E]'
              : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 border-transparent'
          }`}
        >
          <span className="material-symbols-outlined text-xl">settings</span>Preferences
        </button>
        <button onClick={() => navigate('/')} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm text-red-400 hover:bg-red-50 hover:text-red-600 transition-all border-l-4 border-transparent">
          <span className="material-symbols-outlined text-xl">logout</span>Sign Out
        </button>
      </div>
    </>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 font-sans antialiased">

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar — desktop fixed, mobile drawer */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-100 shadow-lg flex flex-col p-5 transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <SidebarContent />
      </aside>

      {/* Main */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen overflow-hidden">

        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-100 flex items-center justify-between px-6 h-16 shadow-sm">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="md:hidden text-gray-500 hover:text-gray-900 p-1">
              <span className="material-symbols-outlined text-2xl">menu</span>
            </button>
            <div>
              <h2 className="text-lg font-black text-gray-900">{TITLES[activeTab]}</h2>
              <p className="text-xs text-gray-400 hidden sm:block">Zamzam Mall · Vendor Portal</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {activeTab === 'dashboard' && (
              <button
                onClick={() => setActiveTab('collections')}
                className="flex items-center gap-1.5 bg-[#2D8A5E] text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-[#1E5C3F] transition-colors shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px]">add</span>
                New Collection
              </button>
            )}
            <button onClick={() => navigate('/')} className="text-gray-400 hover:text-gray-700 transition-colors p-1" title="Back to store">
              <span className="material-symbols-outlined text-xl">storefront</span>
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          {renderView()}
        </main>
      </div>
    </div>
  );
}
