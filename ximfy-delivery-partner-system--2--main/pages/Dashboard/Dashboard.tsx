
import React from 'react';
import { 
  Truck, 
  IndianRupee, 
  Clock, 
  Star,
  ChevronRight,
  TrendingUp,
  MapPin,
  CheckCircle,
  Briefcase,
  AlertCircle,
  Lock
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell 
} from 'recharts';
import { MOCK_DELIVERIES, MOCK_EARNINGS, COLORS } from '../../constants';
import Layout from '../../components/Layout';
import { Link, useNavigate } from 'react-router-dom';

const StatCard = ({ label, value, icon: Icon, color, trend }: any) => (
  <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-all">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-2xl ${color} bg-opacity-10`}>
        <Icon className={color.replace('bg-', 'text-')} size={24} />
      </div>
      {trend && (
        <span className="text-xs font-bold text-green-500 flex items-center gap-1 bg-green-50 px-2 py-1 rounded-full">
          <TrendingUp size={12} /> {trend}
        </span>
      )}
    </div>
    <div>
      <p className="text-gray-500 text-sm font-medium">{label}</p>
      <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  // Agent Constraint: Check if there's an ongoing delivery
  const hasActiveOrder = MOCK_DELIVERIES.some(d => d.status === 'TRANSIT' || d.status === 'ASSIGNED');

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Welcome back, Rajesh!</h1>
            <p className="text-gray-500">You're currently in the <span className="text-[#22c55e] font-bold">Viman Nagar Zone</span>.</p>
          </div>
          <button 
            onClick={() => navigate('/deliveries')}
            className="bg-[#22c55e] hover:bg-[#16a34a] text-white px-6 py-3 rounded-2xl shadow-lg flex items-center gap-3 transition-all active:scale-95"
          >
            <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
            <span className="font-bold">{hasActiveOrder ? 'Active Run In Progress' : 'Online & Accepting Orders'}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <StatCard 
            label="Deliveries (MTD)" 
            value="124" 
            icon={Truck} 
            color="bg-green-500" 
            trend="+12%"
          />
          <StatCard 
            label="Earnings (Today)" 
            value="₹450" 
            icon={IndianRupee} 
            color="bg-emerald-500" 
            trend="+5%"
          />
          <StatCard 
            label="Active Hours" 
            value="38.5h" 
            icon={Clock} 
            color="bg-green-600" 
          />
          <StatCard 
            label="Partner Rating" 
            value="4.8" 
            icon={Star} 
            color="bg-amber-500" 
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Daily Earnings Trend</h2>
              <Link to="/earnings" className="text-sm font-bold text-[#22c55e] hover:underline">Full Analytics</Link>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MOCK_EARNINGS.history}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: '#f0fdf4'}}
                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                  />
                  <Bar dataKey="amount" fill="#22c55e" radius={[6, 6, 0, 0]} barSize={32}>
                    {MOCK_EARNINGS.history.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 5 ? '#14532d' : '#22c55e'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[#14532d] text-white p-8 rounded-3xl shadow-lg relative overflow-hidden flex flex-col justify-between">
            <div className="relative z-10 space-y-6">
              <h2 className="text-xl font-bold">Hub Activities</h2>
              <div className="space-y-3">
                <button 
                  onClick={() => !hasActiveOrder && navigate('/deliveries')}
                  className={`w-full p-4 rounded-2xl flex items-center justify-between group text-left transition-all ${hasActiveOrder ? 'bg-white/5 opacity-50 cursor-default' : 'bg-white/10 hover:bg-white/20'}`}
                >
                  <div className="flex items-center gap-3">
                    {hasActiveOrder ? <Lock size={20} className="text-white/40" /> : <Briefcase size={20} className="text-[#86efac]" />}
                    <div>
                      <p className="font-bold">Available Shifts</p>
                      <p className="text-xs text-white/60">{hasActiveOrder ? 'Complete current run first' : '6 slots open in Pune North'}</p>
                    </div>
                  </div>
                  {!hasActiveOrder && <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />}
                </button>
                <button 
                  onClick={() => navigate('/earnings')}
                  className="w-full bg-white/10 hover:bg-white/20 transition-all p-4 rounded-2xl flex items-center justify-between group text-left"
                >
                  <div className="flex items-center gap-3">
                    <IndianRupee size={20} className="text-[#86efac]" />
                    <div>
                      <p className="font-bold">Wallet & Payout</p>
                      <p className="text-xs text-white/60">Balance: ₹{MOCK_EARNINGS.walletBalance}</p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/10 relative z-10">
              {hasActiveOrder ? (
                <div className="flex items-center gap-2 text-sm text-amber-400 font-bold">
                  <AlertCircle size={16} /> Notification Lock: Active Run
                </div>
              ) : (
                <div className="flex items-center gap-2 text-sm text-[#86efac] font-bold">
                  <CheckCircle size={16} /> Ready for Dispatch
                </div>
              )}
            </div>
            
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-800">Recent Activity</h2>
            <button 
              onClick={() => navigate('/deliveries')}
              className="text-[#22c55e] font-bold text-sm hover:underline"
            >
              Full History
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                  <th className="px-6 py-4 font-bold">Order ID</th>
                  <th className="px-6 py-4 font-bold">Customer</th>
                  <th className="px-6 py-4 font-bold">Address Snippet</th>
                  <th className="px-6 py-4 font-bold">Earnings</th>
                  <th className="px-6 py-4 font-bold">Status</th>
                  <th className="px-6 py-4 font-bold"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {MOCK_DELIVERIES.slice(0, 4).map((delivery) => (
                  <tr key={delivery.id} className="hover:bg-green-50/50 transition-colors group">
                    <td className="px-6 py-4 font-bold text-gray-800">{delivery.id}</td>
                    <td className="px-6 py-4 text-gray-600">{delivery.customerName}</td>
                    <td className="px-6 py-4 text-gray-500 text-sm italic">{delivery.address.slice(0, 25)}...</td>
                    <td className="px-6 py-4 font-bold text-[#14532d]">₹{delivery.earnings}</td>
                    <td className="px-6 py-4">
                      <span className={`
                        px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide
                        ${delivery.status === 'ASSIGNED' ? 'bg-green-100 text-green-700' : 
                          delivery.status === 'TRANSIT' ? 'bg-amber-100 text-amber-600' : 
                          'bg-emerald-100 text-emerald-700'}
                      `}>
                        {delivery.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => navigate('/deliveries')}
                        className="p-2 hover:bg-[#22c55e] hover:text-white rounded-xl transition-all text-gray-400"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
