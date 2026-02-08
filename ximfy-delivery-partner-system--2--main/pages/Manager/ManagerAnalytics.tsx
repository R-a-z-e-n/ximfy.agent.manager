
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { 
  ArrowLeft, 
  BarChart3, 
  TrendingUp, 
  Package, 
  Users, 
  Truck, 
  Clock, 
  Zap, 
  AlertCircle,
  ChevronDown,
  // Added missing Calendar import
  Calendar
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { XimfyLogo } from '../../components/Brand';

const PRODUCTIVITY_DATA = [
  { time: '08:00', orders: 42, agents: 12 },
  { time: '10:00', orders: 128, agents: 18 },
  { time: '12:00', orders: 156, agents: 22 },
  { time: '14:00', orders: 110, agents: 20 },
  { time: '16:00', orders: 194, agents: 25 },
  { time: '18:00', orders: 230, agents: 28 },
  { time: '20:00', orders: 140, agents: 24 },
];

const TURNOVER_DATA = [
  { name: 'Dairy', value: 400 },
  { name: 'Bakery', value: 300 },
  { name: 'Pantry', value: 200 },
  { name: 'Beverages', value: 150 },
];

const COLORS = ['#22c55e', '#14532d', '#86efac', '#16a34a'];

const ManagerAnalytics: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
      <header className="bg-[#14532d] text-white h-20 px-8 flex justify-between items-center fixed top-0 left-0 right-0 z-50 shadow-xl">
        <div className="flex items-center gap-8">
           <button onClick={() => navigate('/manager/profile')} className="p-3 hover:bg-white/10 rounded-2xl transition-all">
             <ArrowLeft size={24} />
           </button>
          <XimfyLogo color="white" size="md" />
          <div className="h-8 w-[1px] bg-white/10 hidden md:block"></div>
          <span className="hidden md:block text-xs font-black uppercase tracking-widest opacity-60">Intelligence Hub</span>
        </div>
        <div className="flex items-center gap-4">
           <div className="px-4 py-2 bg-white/10 rounded-xl text-xs font-bold border border-white/10 flex items-center gap-2">
              <Calendar size={14} /> Today (Live) <ChevronDown size={14} />
           </div>
        </div>
      </header>

      <main className="pt-28 pb-12 px-4 md:px-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="text-3xl font-black text-gray-800 tracking-tight">Warehouse Intelligence</h1>
            <p className="text-gray-500 font-medium">Real-time performance monitoring and throughput trends</p>
          </div>
          <div className="flex gap-4">
            <div className="p-4 bg-white rounded-3xl shadow-sm border border-gray-100 text-center flex-1 md:flex-none md:min-w-[140px]">
               <p className="text-2xl font-black text-[#22c55e]">98.2%</p>
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Fulfillment Score</p>
            </div>
            <div className="p-4 bg-white rounded-3xl shadow-sm border border-gray-100 text-center flex-1 md:flex-none md:min-w-[140px]">
               <p className="text-2xl font-black text-[#14532d]">14m</p>
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Avg. Prep Time</p>
            </div>
          </div>
        </div>

        {/* Core Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           {[
             { label: 'Total Shipments', val: '2,842', trend: '+14%', icon: Truck, color: 'text-blue-600', bg: 'bg-blue-50' },
             { label: 'Active Partners', val: '38', trend: 'Stable', icon: Users, color: 'text-[#22c55e]', bg: 'bg-green-50' },
             { label: 'Inventory Value', val: '₹14.2L', trend: '-2%', icon: Package, color: 'text-amber-600', bg: 'bg-amber-50' },
             { label: 'Delivery Efficiency', val: '94%', trend: '+5%', icon: Zap, color: 'text-purple-600', bg: 'bg-purple-50' },
           ].map((stat, i) => (
             <div key={i} className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 hover:shadow-lg transition-all">
                <div className="flex justify-between items-start mb-4">
                   <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                      <stat.icon size={24} />
                   </div>
                   <span className="text-[10px] font-black bg-gray-50 px-2 py-1 rounded-full text-gray-400 uppercase">{stat.trend}</span>
                </div>
                <h4 className="text-2xl font-black text-gray-800">{stat.val}</h4>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
             </div>
           ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Throughput Chart */}
           <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-8">
                 <div>
                    <h3 className="text-xl font-black text-gray-800 tracking-tight">Fleet Productivity</h3>
                    <p className="text-xs text-gray-400">Order load vs Active fleet size</p>
                 </div>
                 <div className="flex gap-4">
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase text-gray-400">
                       <div className="w-2 h-2 bg-[#22c55e] rounded-full" /> Orders
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase text-gray-400">
                       <div className="w-2 h-2 bg-[#14532d] rounded-full" /> Fleet
                    </div>
                 </div>
              </div>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={PRODUCTIVITY_DATA}>
                      <defs>
                         <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#22c55e" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                         </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                      <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 11}} dy={15} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 11}} />
                      <Tooltip 
                         contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)'}}
                      />
                      <Area type="monotone" dataKey="orders" stroke="#22c55e" strokeWidth={3} fillOpacity={1} fill="url(#colorOrders)" />
                      <Line type="monotone" dataKey="agents" stroke="#14532d" strokeWidth={3} dot={{r: 4}} />
                   </AreaChart>
                </ResponsiveContainer>
              </div>
           </div>

           {/* Inventory Mix */}
           <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col justify-between">
              <div>
                 <h3 className="text-xl font-black text-gray-800 tracking-tight">Category Turnover</h3>
                 <p className="text-xs text-gray-400">Highest volume SKU distributions</p>
              </div>
              <div className="h-[250px] relative">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                       <Pie
                          data={TURNOVER_DATA}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={8}
                          dataKey="value"
                       >
                          {TURNOVER_DATA.map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                       </Pie>
                       <Tooltip />
                    </PieChart>
                 </ResponsiveContainer>
                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center">
                       <p className="text-2xl font-black text-gray-800">1.2k</p>
                       <p className="text-[8px] font-black uppercase text-gray-400">Daily Units</p>
                    </div>
                 </div>
              </div>
              <div className="space-y-3">
                 {TURNOVER_DATA.map((item, i) => (
                    <div key={i} className="flex justify-between items-center text-xs font-bold">
                       <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                          <span className="text-gray-600">{item.name}</span>
                       </div>
                       <span className="text-gray-800">{Math.round((item.value / 1050) * 100)}%</span>
                    </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Anomaly / Alert Section */}
        <div className="bg-amber-50 border border-amber-100 rounded-[2rem] p-8 flex flex-col md:flex-row items-center gap-8 shadow-inner">
           <div className="p-4 bg-white rounded-3xl text-amber-500 shadow-sm shrink-0">
              <AlertCircle size={32} />
           </div>
           <div className="flex-1 text-center md:text-left space-y-1">
              <h4 className="text-lg font-black text-amber-900 tracking-tight uppercase">Turnover Anomaly Detected</h4>
              <p className="text-sm text-amber-800/80 font-medium">
                 "Bakery" category stock is moving 40% faster than seasonal norms. Suggesting a 25% increase in restock frequency for SKUs #422-B1 through #422-B8.
              </p>
           </div>
           <button className="px-8 py-4 bg-amber-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-amber-200 hover:bg-amber-700 transition-all">
              Update Stock Strategy
           </button>
        </div>
      </main>
    </div>
  );
};

export default ManagerAnalytics;
