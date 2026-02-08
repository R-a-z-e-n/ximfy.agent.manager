
import React from 'react';
import { 
  Building2, 
  User, 
  ShieldCheck, 
  MapPin, 
  Mail, 
  Phone, 
  Settings, 
  Award,
  Package,
  ArrowLeft,
  BarChart3,
  TrendingUp,
  Activity,
  Zap,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { XimfyLogo } from '../../components/Brand';
import { COLORS } from '../../constants';

const ManagerProfile: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Dedicated Header for Manager Context */}
      <header className="bg-[#14532d] text-white h-20 px-8 flex justify-between items-center fixed top-0 left-0 right-0 z-50 shadow-xl">
        <div className="flex items-center gap-8">
           <button onClick={() => navigate('/manager/dashboard')} className="p-3 hover:bg-white/10 rounded-2xl transition-all">
             <ArrowLeft size={24} />
           </button>
          <XimfyLogo color="white" size="md" />
          <div className="h-8 w-[1px] bg-white/10 hidden md:block"></div>
          <span className="hidden md:block text-xs font-black uppercase tracking-widest opacity-60">Manager Profile Portal</span>
        </div>
        <button onClick={onLogout} className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl transition-all"><LogOut size={20} /></button>
      </header>

      <main className="pt-28 pb-12 px-4 md:px-8 max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
        
        {/* New Highly Prominent Analytics & Performance Section */}
        <div className="bg-gradient-to-br from-[#8B31B1] to-[#4c1d95] rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-white/10 transition-all duration-700" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full -ml-32 -mb-32 blur-2xl" />
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="space-y-6 flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
                <Activity size={14} className="text-[#a78bfa]" /> Strategic Intelligence Dashboard
              </div>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter leading-none">
                Optimize Hub <br /> Performance.
              </h2>
              <p className="text-white/70 font-medium max-w-sm leading-relaxed">
                Analyze warehouse throughput, individual agent productivity, and inventory turnover ratios in real-time.
              </p>
            </div>

            <div className="w-full lg:w-auto flex flex-col gap-4">
              <button 
                onClick={() => navigate('/manager/analytics')}
                className="w-full lg:w-72 bg-white text-[#8B31B1] px-8 py-5 rounded-2xl font-black shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group/btn"
              >
                Detailed Analytics <BarChart3 size={20} className="group-hover/btn:translate-y-[-2px] transition-transform" />
              </button>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-2xl text-center">
                  <p className="text-2xl font-black">94%</p>
                  <p className="text-[9px] font-black uppercase opacity-60">Efficiency</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-2xl text-center">
                  <p className="text-2xl font-black">2.4k</p>
                  <p className="text-[9px] font-black uppercase opacity-60">Runs/Mo</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-violet-50/50 rounded-bl-full -z-0" />
          
          <div className="flex flex-col md:flex-row gap-10 items-center md:items-start relative z-10">
            <div className="w-40 h-40 bg-[#8B31B1] rounded-[3rem] flex items-center justify-center relative border-8 border-white shadow-2xl overflow-hidden group">
               <User size={80} className="text-[#a78bfa]" />
               <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                 <Settings className="text-white" size={32} />
               </div>
            </div>
            
            <div className="space-y-6 flex-1 text-center md:text-left">
              <div>
                <h2 className="text-4xl font-black text-gray-800 tracking-tighter">Karan Deshmukh</h2>
                <div className="flex items-center justify-center md:justify-start gap-3 mt-1 text-[10px] font-black uppercase tracking-widest text-[#8B31B1]">
                  <Award size={14} /> Senior Warehouse Lead • Viman Nagar Hub
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-3 text-gray-600 p-4 bg-gray-50 rounded-2xl border border-transparent hover:border-violet-100 transition-all group">
                  <Mail size={18} className="text-[#8B31B1] group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-sm">karan.d@ximfy.com</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600 p-4 bg-gray-50 rounded-2xl border border-transparent hover:border-violet-100 transition-all group">
                  <Building2 size={18} className="text-[#8B31B1] group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-sm">Hub ID #422001</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600 p-4 bg-gray-50 rounded-2xl border border-transparent hover:border-violet-100 transition-all md:col-span-2 group">
                  <MapPin size={18} className="text-[#8B31B1] group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-sm">Plot 12A, Phase II, Viman Nagar Logistics Zone, Pune</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="bg-white rounded-[2rem] p-10 shadow-sm border border-gray-100 space-y-8">
              <h3 className="text-xl font-black text-gray-800 flex items-center gap-3">
                 <ShieldCheck className="text-[#8B31B1]" size={24} /> Admin Privileges
              </h3>
              <div className="space-y-4">
                 {[
                   { label: 'Fleet Provisioning', desc: 'Add/Remove Partners', active: true },
                   { label: 'Inventory Control', desc: 'Manage SKU stock levels', active: true },
                   { label: 'Wallet Disbursal', desc: 'Authorize batch payouts', active: false },
                   { label: 'Zone Broadcaster', desc: 'Push orders to zone', active: true }
                 ].map((priv, idx) => (
                   <div key={idx} className="flex justify-between items-center p-4 bg-gray-50/50 rounded-2xl hover:bg-violet-50/50 transition-colors">
                      <div>
                        <p className="text-sm font-bold text-gray-800">{priv.label}</p>
                        <p className="text-[10px] text-gray-400 font-medium">{priv.desc}</p>
                      </div>
                      <div className={`w-2.5 h-2.5 rounded-full ${priv.active ? 'bg-[#8B31B1] shadow-[0_0_8px_rgba(139,49,177,0.6)]' : 'bg-gray-300'}`} />
                   </div>
                 ))}
              </div>
           </div>

           <div className="space-y-8">
              <div className="bg-[#14532d] text-white rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden group h-full">
                <div className="relative z-10 space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/10 rounded-2xl shadow-inner"><Package size={24} className="text-[#86efac]" /></div>
                    <h3 className="text-xl font-bold">Warehouse Status</h3>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest opacity-60 mb-2">
                        <span>Storage Capacity</span>
                        <span>82%</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-[#86efac] w-[82%]" />
                      </div>
                    </div>
                    <div className="flex gap-4">
                       <div className="flex-1 p-4 bg-white/5 border border-white/10 rounded-2xl text-center">
                          <p className="text-2xl font-black">1.2k</p>
                          <p className="text-[9px] font-black uppercase opacity-60">Total SKU</p>
                       </div>
                       <div className="flex-1 p-4 bg-white/5 border border-white/10 rounded-2xl text-center">
                          <p className="text-2xl font-black">18</p>
                          <p className="text-[9px] font-black uppercase opacity-60">Active Runs</p>
                       </div>
                    </div>
                  </div>
                </div>
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-white/5 rounded-full blur-3xl" />
              </div>
           </div>
        </div>

        <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
           <div className="flex items-center gap-4">
             <div className="p-4 bg-red-50 text-red-600 rounded-2xl"><LogOut size={24} /></div>
             <div>
               <p className="font-bold text-gray-800">Close Administrative Session</p>
               <p className="text-xs text-gray-400">Ensure all pending dispatch orders are broadcasted</p>
             </div>
           </div>
           <button onClick={onLogout} className="w-full md:w-auto px-10 py-4 bg-gray-900 hover:bg-black text-white rounded-[1.25rem] font-bold shadow-xl transition-all active:scale-95">
             Exit Management Portal
           </button>
        </div>
      </main>
    </div>
  );
};

export default ManagerProfile;
