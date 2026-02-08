
import React, { useState, useMemo } from 'react';
import { 
  Users, 
  UserPlus, 
  Building2, 
  Search, 
  Copy, 
  CheckCircle, 
  X, 
  ChevronRight, 
  ChevronDown,
  Key, 
  Trash2, 
  LogOut, 
  Truck, 
  ArrowRight,
  ShieldCheck,
  Eye,
  EyeOff,
  Package,
  BellRing,
  Smartphone,
  CreditCard,
  User,
  AlertTriangle,
  Send,
  Loader2,
  Settings,
  PlusCircle,
  MapPin,
  Save,
  ShieldIcon,
  PhoneCallIcon,
  UploadIcon,
  Zap,
  SlidersHorizontal,
  Clock,
  Activity,
  Navigation2
} from 'lucide-react';
import { XimfyLogo } from '../../components/Brand';
import { MOCK_INVENTORY, MOCK_DELIVERIES, COLORS } from '../../constants';
import { useNavigate } from 'react-router-dom';

const ManagerDashboard: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'agents' | 'inventory' | 'orders'>('agents');
  const [showRegForm, setShowRegForm] = useState(false);
  const [showSkuForm, setShowSkuForm] = useState(false);
  const [search, setSearch] = useState('');
  const [copySuccess, setCopySuccess] = useState<string | null>(null);
  const [newAgentData, setNewAgentData] = useState<any>(null);
  const [showPass, setShowPass] = useState(false);
  const [pushingOrder, setPushingOrder] = useState<string | null>(null);
  const [isSavingSku, setIsSavingSku] = useState(false);
  
  // Fleet management state
  const [expandedAgentId, setExpandedAgentId] = useState<string | null>(null);
  
  // Inventory Threshold State
  const [lowStockThreshold, setLowStockThreshold] = useState(25);
  const [showThresholdSettings, setShowThresholdSettings] = useState(false);

  // OTP Simulation for Manager Form
  const [otpMode, setOtpMode] = useState<'NONE' | 'PHONE' | 'AADHAR'>('NONE');
  const [formVerified, setFormVerified] = useState({ phone: false, aadhar: false });

  // Dynamic state for local management
  const [agents, setAgents] = useState([
    { id: 'AGT-7701', name: 'Rajesh Prakash', email: 'rajesh.p@ximfy.com', status: 'ACTIVE', currentOrder: 'DEL-102', kyc: 'VERIFIED', upi: 'rajesh@okaxis', dailyTotal: 14, lastActive: 'Just now', rating: 4.9 },
    { id: 'AGT-7705', name: 'Suresh Kumar', email: 'suresh.k@ximfy.com', status: 'IDLE', currentOrder: null, kyc: 'VERIFIED', upi: 'suresh.k@paytm', dailyTotal: 8, lastActive: '12m ago', rating: 4.7 },
    { id: 'AGT-7708', name: 'Anjali Singh', email: 'anjali.s@ximfy.com', status: 'IDLE', currentOrder: null, kyc: 'PENDING', upi: null, dailyTotal: 0, lastActive: '2h ago', rating: 0 },
  ]);

  const [inventory, setInventory] = useState(MOCK_INVENTORY);

  // Memoized alerts for inventory
  const lowStockAlerts = useMemo(() => {
    return inventory.filter(item => item.stock < lowStockThreshold);
  }, [inventory, lowStockThreshold]);

  const generatePassword = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    let pass = "";
    for (let i = 0; i < 12; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return pass;
  };

  const handleVerifyOtp = (type: 'phone' | 'aadhar') => {
    setFormVerified(prev => ({ ...prev, [type]: true }));
    setOtpMode('NONE');
  };

  const handleDeleteAgent = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to remove this agent from the hub fleet? This action cannot be undone.")) {
      setAgents(agents.filter(a => a.id !== id));
    }
  };

  const handleRegisterAgent = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const pass = generatePassword();
    
    const newAgent = {
      id: `AGT-${Math.floor(Math.random() * 9000 + 1000)}`,
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      hub: 'Viman Nagar Hub',
      password: pass,
      status: 'IDLE',
      kyc: 'VERIFIED',
      upi: (formData.get('upi') as string) || 'N/A',
      currentOrder: null,
      dailyTotal: 0,
      lastActive: 'Just now',
      rating: 0
    };

    setNewAgentData(newAgent);
    setAgents([newAgent, ...agents]);
    setShowRegForm(false);
    setFormVerified({ phone: false, aadhar: false });
  };

  const handleAddSku = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingSku(true);
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    
    setTimeout(() => {
      const newSku = {
        id: `SKU-${Math.floor(Math.random() * 900 + 100)}`,
        name: formData.get('skuName') as string,
        category: formData.get('category') as string,
        stock: parseInt(formData.get('stock') as string),
        status: parseInt(formData.get('stock') as string) > lowStockThreshold ? 'IN_STOCK' : 'LOW_STOCK'
      };
      setInventory([newSku as any, ...inventory]);
      setIsSavingSku(false);
      setShowSkuForm(false);
    }, 1200);
  };

  const handlePushNotification = (orderId: string) => {
    setPushingOrder(orderId);
    setTimeout(() => {
      setPushingOrder(null);
      alert(`Order ${orderId} has been broadcasted to all IDLE agents in the zone.`);
    }, 1200);
  };

  const toggleAgentExpand = (id: string) => {
    setExpandedAgentId(expandedAgentId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Manager Header */}
      <header className="bg-[#14532d] text-white h-20 px-8 flex justify-between items-center fixed top-0 left-0 right-0 z-50 shadow-xl">
        <div className="flex items-center gap-8">
          <XimfyLogo color="white" size="md" />
          <div className="h-8 w-[1px] bg-white/10 hidden md:block"></div>
          <div className="hidden md:flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#86efac]">
            <Building2 size={16} /> Viman Nagar Hub #422
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right">
            <p className="text-sm font-bold">Manager Karan</p>
            <p className="text-[10px] text-white/50 font-black uppercase tracking-widest">Hub Lead</p>
          </div>
          <button 
            onClick={() => navigate('/manager/profile')}
            className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl transition-all"
          >
            <Settings size={20} />
          </button>
          <button 
            onClick={onLogout}
            className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl transition-all"
          >
            <LogOut size={20} />
          </button>
        </div>
      </header>

      <main className="pt-28 pb-12 px-4 md:px-8 max-w-7xl mx-auto space-y-8">
        {/* Navigation Tabs */}
        <div className="flex gap-4 border-b border-gray-200 pb-2">
          {[
            { id: 'agents', label: 'Fleet Management', icon: Users },
            { id: 'inventory', label: 'Stock & Inventory', icon: Package },
            { id: 'orders', label: 'Order Dispatch', icon: Send }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all relative ${activeTab === tab.id ? 'bg-[#14532d] text-white shadow-lg' : 'text-gray-400 hover:bg-gray-100'}`}
            >
              <tab.icon size={18} />
              {tab.label}
              {tab.id === 'inventory' && lowStockAlerts.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white">
                  {lowStockAlerts.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content: Inventory Management */}
        {activeTab === 'inventory' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div className="space-y-1">
                <h2 className="text-2xl font-black text-gray-800">Warehouse Inventory</h2>
                <p className="text-sm text-gray-500">Monitoring Hub #422 Stock levels • {inventory.length} SKUs Managed</p>
              </div>
              <div className="flex gap-3 w-full md:w-auto">
                <button 
                  onClick={() => setShowThresholdSettings(!showThresholdSettings)}
                  className={`flex items-center gap-2 px-6 py-4 rounded-2xl font-bold shadow-md transition-all ${showThresholdSettings ? 'bg-[#14532d] text-white' : 'bg-white text-gray-700 border border-gray-100 hover:bg-gray-50'}`}
                >
                  <SlidersHorizontal size={18} /> 
                  <span className="hidden sm:inline">Threshold: {lowStockThreshold}</span>
                </button>
                <button 
                  onClick={() => setShowSkuForm(true)}
                  className="flex-1 md:flex-none bg-[#14532d] text-white px-8 py-4 rounded-2xl font-bold shadow-xl flex items-center justify-center gap-2 hover:bg-black transition-all"
                >
                  <PlusCircle size={20} /> Add New SKU
                </button>
              </div>
            </div>

            {/* Configurable Threshold Settings Bar */}
            {showThresholdSettings && (
              <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm animate-in slide-in-from-top-4 duration-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-amber-50 rounded-2xl text-amber-600">
                      <Zap size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">Low Stock Threshold</p>
                      <p className="text-xs text-gray-400">Trigger alerts when SKU count drops below this value</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 w-full md:w-64">
                    <input 
                      type="range" 
                      min="5" 
                      max="100" 
                      step="5"
                      className="w-full accent-[#14532d]"
                      value={lowStockThreshold}
                      onChange={(e) => setLowStockThreshold(parseInt(e.target.value))}
                    />
                    <span className="font-black text-xl text-[#14532d] w-12">{lowStockThreshold}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Real-time Alerts Section */}
            {lowStockAlerts.length > 0 && (
              <div className="bg-red-50 border border-red-100 rounded-[2.5rem] p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 bg-white rounded-[1.75rem] shadow-sm flex items-center justify-center text-red-500 animate-pulse">
                    <BellRing size={32} />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-red-900 tracking-tight uppercase">Critical Stock Warnings</h3>
                    <p className="text-sm text-red-800/80 font-medium">
                      There are {lowStockAlerts.length} items currently below your threshold of {lowStockThreshold} units. Restock recommended.
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => navigate('/manager/analytics')}
                  className="w-full md:w-auto px-8 py-4 bg-red-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-red-200 hover:bg-red-700 transition-all active:scale-95"
                >
                  Analyze Turnover
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {inventory.map(item => {
                const isLow = item.stock < lowStockThreshold;
                return (
                  <div key={item.id} className={`bg-white p-6 rounded-[2rem] border shadow-sm hover:shadow-lg transition-all group ${isLow ? 'border-red-100 bg-red-50/10' : 'border-gray-100'}`}>
                    <div className="flex justify-between items-start mb-4">
                      <div className={`p-3 rounded-2xl transition-colors ${isLow ? 'bg-red-100 text-red-600' : 'bg-gray-50 text-gray-600'}`}>
                        <Package size={24} />
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest
                        ${isLow ? 'bg-red-100 text-red-700 animate-pulse' : 'bg-green-100 text-green-700'}
                      `}>
                        {isLow ? 'LOW STOCK' : 'IN STOCK'}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-gray-800 leading-tight">{item.name}</h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1 mb-4">{item.category} • {item.id}</p>
                    <div className="flex justify-between items-end">
                      <div>
                        <p className={`text-2xl font-black ${isLow ? 'text-red-600' : 'text-gray-800'}`}>{item.stock}</p>
                        <p className="text-[10px] text-gray-400 font-black uppercase">Units Remaining</p>
                      </div>
                      <button 
                        onClick={() => alert(`Opening Full Management Controls for ${item.name} (ID: ${item.id})`)}
                        className={`p-2 rounded-xl transition-all group-hover:translate-x-1 ${isLow ? 'text-red-500 hover:bg-red-50' : 'text-[#22c55e] hover:bg-green-50'}`}
                      >
                        <ChevronRight size={20}/>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab Content: Agents Management */}
        {activeTab === 'agents' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-end">
              <div>
                <h2 className="text-2xl font-black text-gray-800">Fleet Operations</h2>
                <p className="text-sm text-gray-500">Managing {agents.length} active partners in the zone</p>
              </div>
              <button 
                onClick={() => setShowRegForm(true)}
                className="bg-[#22c55e] text-white px-8 py-4 rounded-2xl font-bold shadow-xl hover:bg-[#16a34a] transition-all flex items-center gap-2"
              >
                <UserPlus size={20} /> Register & Provision Agent
              </button>
            </div>

            <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
               <div className="overflow-x-auto">
                 <table className="w-full text-left border-collapse">
                    <thead>
                       <tr className="bg-gray-50/50 text-[10px] text-gray-400 font-black uppercase tracking-widest">
                          <th className="px-8 py-4">Partner Profile</th>
                          <th className="px-8 py-4">Activity Status</th>
                          <th className="px-8 py-4">KYC Status</th>
                          <th className="px-8 py-4">Daily Runs</th>
                          <th className="px-8 py-4 text-right">Admin</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                       {agents.map((agent) => (
                          <React.Fragment key={agent.id}>
                            <tr 
                              onClick={() => toggleAgentExpand(agent.id)}
                              className={`hover:bg-green-50/30 transition-colors cursor-pointer group ${expandedAgentId === agent.id ? 'bg-green-50/20' : ''}`}
                            >
                               <td className="px-8 py-5">
                                  <div className="flex items-center gap-3">
                                     <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold transition-all ${expandedAgentId === agent.id ? 'bg-[#22c55e] text-white' : 'bg-green-50 text-[#22c55e]'}`}>
                                        {agent.name.charAt(0)}
                                     </div>
                                     <div>
                                        <p className="font-bold text-gray-800 flex items-center gap-2">
                                          {agent.name}
                                          {expandedAgentId === agent.id ? <ChevronDown size={14} className="text-gray-300 rotate-180 transition-transform" /> : <ChevronDown size={14} className="text-gray-300 transition-transform" />}
                                        </p>
                                        <p className="text-[10px] text-gray-400 font-mono tracking-tight">{agent.id}</p>
                                     </div>
                                  </div>
                               </td>
                               <td className="px-8 py-5">
                                  <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${agent.status === 'ACTIVE' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'}`}>
                                     {agent.status}
                                  </span>
                               </td>
                               <td className="px-8 py-5">
                                  <div className={`flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest ${agent.kyc === 'VERIFIED' ? 'text-green-600' : 'text-amber-500'}`}>
                                     {agent.kyc === 'VERIFIED' ? <ShieldCheck size={14}/> : <AlertTriangle size={14}/>} {agent.kyc}
                                  </div>
                               </td>
                               <td className="px-8 py-5">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm font-black text-gray-800">{agent.dailyTotal}</span>
                                    <span className="text-[9px] text-gray-400 font-black uppercase tracking-widest">orders</span>
                                  </div>
                               </td>
                               <td className="px-8 py-5 text-right">
                                  <button 
                                    onClick={(e) => handleDeleteAgent(agent.id, e)}
                                    className="p-2 hover:bg-white rounded-lg shadow-sm text-gray-400 hover:text-red-500 transition-all active:scale-95"
                                  >
                                    <Trash2 size={18}/>
                                  </button>
                               </td>
                            </tr>
                            {/* Collapsible Row */}
                            {expandedAgentId === agent.id && (
                              <tr className="bg-gray-50/30 animate-in slide-in-from-top-2 duration-300">
                                <td colSpan={5} className="px-8 py-6 border-l-4 border-[#22c55e]">
                                  <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                                    <div className="space-y-3">
                                      <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                        <Clock size={12} className="text-[#22c55e]" /> Last Activity
                                      </p>
                                      <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                                        <p className="text-sm font-black text-gray-800">{agent.lastActive}</p>
                                        <p className="text-[10px] text-gray-400 font-medium">Recorded at Hub Gateway</p>
                                      </div>
                                    </div>

                                    <div className="space-y-3">
                                      <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                        <Activity size={12} className="text-[#22c55e]" /> Performance Score
                                      </p>
                                      <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                                        <p className="text-sm font-black text-gray-800">{agent.rating ? `${agent.rating} / 5.0` : 'No Data'}</p>
                                        <div className="h-1 bg-gray-100 rounded-full mt-2">
                                          <div className="h-full bg-[#22c55e] rounded-full" style={{ width: `${(agent.rating / 5) * 100}%` }} />
                                        </div>
                                      </div>
                                    </div>

                                    <div className="space-y-3">
                                      <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                        <Navigation2 size={12} className="text-[#22c55e]" /> Current Status
                                      </p>
                                      <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                                        <p className="text-sm font-black text-gray-800">{agent.currentOrder || 'Searching for orders...'}</p>
                                        <p className="text-[10px] text-gray-400 font-medium">{agent.status === 'ACTIVE' ? 'On Route' : 'Stationary at Hub'}</p>
                                      </div>
                                    </div>

                                    <div className="flex items-end justify-end gap-3 pb-1">
                                      <button className="flex-1 md:flex-none px-4 py-2 text-[10px] font-black uppercase tracking-widest text-[#22c55e] border-2 border-[#22c55e] rounded-xl hover:bg-green-50 transition-all">
                                        View Details
                                      </button>
                                      <button className="flex-1 md:flex-none px-4 py-2 text-[10px] font-black uppercase tracking-widest bg-[#22c55e] text-white rounded-xl shadow-lg shadow-green-100 hover:bg-[#16a34a] transition-all">
                                        Ping Agent
                                      </button>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                       ))}
                    </tbody>
                 </table>
               </div>
            </div>
          </div>
        )}

        {/* Tab Content: Order Dispatch */}
        {activeTab === 'orders' && (
          <div className="space-y-6 animate-in fade-in duration-300">
             <div>
                <h2 className="text-2xl font-black text-gray-800">Dispatch Control</h2>
                <p className="text-sm text-gray-500">Push new orders to available (IDLE) agents in the zone</p>
              </div>

              <div className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-100 bg-gray-50/30">
                  <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Available Delivery Requests</h3>
                  <div className="space-y-4">
                    {MOCK_DELIVERIES.filter(d => d.status === 'ASSIGNED').map(order => (
                      <div key={order.id} className="bg-white p-6 rounded-3xl border border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-4 w-full md:w-auto">
                          <div className="p-4 bg-green-50 rounded-2xl text-[#22c55e]">
                            <Truck size={24} />
                          </div>
                          <div>
                            <h4 className="font-black text-gray-800">{order.customerName}</h4>
                            <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5"><MapPin size={10}/> {order.address.slice(0, 30)}...</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
                           <div className="text-right">
                             <p className="text-sm font-black text-gray-800">₹{order.earnings}</p>
                             <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Payout</p>
                           </div>
                           <button 
                            onClick={() => handlePushNotification(order.id)}
                            disabled={pushingOrder === order.id}
                            className="bg-[#14532d] text-white px-8 py-3 rounded-2xl font-black text-sm shadow-xl flex items-center gap-2 hover:bg-black transition-all active:scale-95 disabled:opacity-50"
                           >
                            {pushingOrder === order.id ? <Loader2 size={18} className="animate-spin" /> : <BellRing size={18} />}
                            {pushingOrder === order.id ? 'Pushing...' : 'Broadcast Order'}
                           </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Dispatcher Guard Rules</h3>
                  <div className="p-6 bg-blue-50 border border-blue-100 rounded-3xl flex gap-4 items-start">
                    <ShieldCheck className="text-blue-600 mt-1" size={24} />
                    <div className="space-y-1">
                      <p className="text-sm font-black text-blue-900 uppercase tracking-tight">Active Duty Protection Enabled</p>
                      <p className="text-xs text-blue-800 leading-relaxed font-medium">
                        System constraints prevent agents from receiving new delivery notifications while they have an active order in TRANSIT or ASSIGNED state. Proximity notifications will only resume once their current status is marked as DELIVERED.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
          </div>
        )}
      </main>

      {/* Agent Registration Modal */}
      {showRegForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-black/60 backdrop-blur-md animate-in fade-in duration-300" onClick={() => setShowRegForm(false)} />
           <div className="relative bg-white w-full max-w-4xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
              <div className="p-10 bg-[#14532d] text-white">
                 <h2 className="text-3xl font-black tracking-tight">Provision New Agent</h2>
                 <p className="opacity-60 text-sm font-medium">Complete onboarding flow including KYC verification</p>
              </div>
              <form onSubmit={handleRegisterAgent} className="p-10 space-y-8 overflow-y-auto max-h-[70vh] no-scrollbar">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Agent Full Name</label>
                       <input name="name" type="text" placeholder="Legal Name" className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#22c55e] outline-none font-bold" required />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Work Email</label>
                       <input name="email" type="email" placeholder="agent@ximfy.com" className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#22c55e] outline-none font-bold" required />
                    </div>
                    
                    {/* Phone Verification Section */}
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Phone Number</label>
                       <div className="flex gap-2">
                          <input type="tel" placeholder="98XXXXXXXX" className="flex-1 p-4 bg-gray-50 border-none rounded-2xl outline-none font-bold" required />
                          <button 
                            type="button" 
                            onClick={() => setOtpMode('PHONE')}
                            className="px-4 bg-green-50 text-[#22c55e] rounded-xl font-bold text-[10px] uppercase tracking-widest"
                          >
                             {formVerified.phone ? 'Verified' : 'Verify'}
                          </button>
                       </div>
                    </div>

                    {/* Aadhar OTP Verification Section */}
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Aadhar Number (UIDAI)</label>
                       <div className="flex gap-2">
                          <input type="text" placeholder="12-digit number" className="flex-1 p-4 bg-gray-50 border-none rounded-2xl outline-none font-bold" required />
                          <button 
                            type="button" 
                            onClick={() => setOtpMode('AADHAR')}
                            className="px-4 bg-green-50 text-[#22c55e] rounded-xl font-bold text-[10px] uppercase tracking-widest"
                          >
                            {formVerified.aadhar ? 'Verified' : 'OTP KYC'}
                          </button>
                       </div>
                    </div>

                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Wallet UPI ID</label>
                       <input name="upi" type="text" placeholder="upi-id@bank" className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#22c55e] outline-none font-bold" required />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Driving License Number</label>
                       <input type="text" placeholder="DL-XXXX-XXXX" className="w-full p-4 bg-gray-50 border-none rounded-2xl outline-none font-bold uppercase" required />
                    </div>
                 </div>

                 {/* Simulated OTP Overlay */}
                 {otpMode !== 'NONE' && (
                    <div className="p-6 bg-blue-50 border border-blue-100 rounded-3xl animate-in fade-in zoom-in-95 duration-300 space-y-4">
                       <div className="flex justify-between items-center">
                          <p className="text-xs font-black text-blue-900 uppercase tracking-tight flex items-center gap-2">
                             <Smartphone size={16} /> Enter OTP sent to {otpMode === 'PHONE' ? 'Agent Mobile' : 'UIDAI Registered Number'}
                          </p>
                          <button type="button" onClick={() => setOtpMode('NONE')} className="text-blue-400 hover:text-blue-600"><X size={16}/></button>
                       </div>
                       <div className="flex gap-4">
                          <input type="text" placeholder="1234" className="flex-1 p-4 bg-white rounded-xl border-none font-black text-center tracking-widest" />
                          <button 
                            type="button" 
                            onClick={() => handleVerifyOtp(otpMode.toLowerCase() as 'phone' | 'aadhar')}
                            className="px-8 bg-blue-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest"
                          >
                             Submit Code
                          </button>
                       </div>
                    </div>
                 )}

                 {/* File Upload Section */}
                 <div className="space-y-4">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Mandatory Document Scans</p>
                    <div className="grid grid-cols-3 gap-4">
                       <div className="p-4 border-2 border-dashed border-gray-100 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-gray-50 cursor-pointer transition-all">
                          <UploadIcon size={20} className="text-gray-300" />
                          <span className="text-[10px] font-black text-gray-400 uppercase">Aadhar Front</span>
                       </div>
                       <div className="p-4 border-2 border-dashed border-gray-100 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-gray-50 cursor-pointer transition-all">
                          <UploadIcon size={20} className="text-gray-300" />
                          <span className="text-[10px] font-black text-gray-400 uppercase">Aadhar Back</span>
                       </div>
                       <div className="p-4 border-2 border-dashed border-gray-100 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-gray-50 cursor-pointer transition-all">
                          <UploadIcon size={20} className="text-gray-300" />
                          <span className="text-[10px] font-black text-gray-400 uppercase">DL Smart Card</span>
                       </div>
                    </div>
                 </div>

                 <div className="p-6 bg-green-50 rounded-3xl border border-green-100 flex gap-4">
                    <Key className="text-[#22c55e] shrink-0" />
                    <p className="text-xs text-green-800 font-medium leading-relaxed">System will securely store these PII details in the database and generate unique partner credentials.</p>
                 </div>

                 <button 
                    type="submit" 
                    className="w-full bg-[#14532d] hover:bg-black text-white py-5 rounded-[2rem] font-black shadow-xl transition-all flex items-center justify-center gap-2 group active:scale-95"
                  >
                    Generate Credentials & Sync Database <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                 </button>
              </form>
           </div>
        </div>
      )}

      {/* SKU Inventory Modal */}
      {showSkuForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-black/60 backdrop-blur-md animate-in fade-in duration-300" onClick={() => setShowSkuForm(false)} />
           <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
              <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-green-50/30">
                <h2 className="text-2xl font-black text-gray-800 tracking-tight">Add New Inventory SKU</h2>
                <button onClick={() => setShowSkuForm(false)} className="p-2 hover:bg-white rounded-full shadow-sm"><X size={24}/></button>
              </div>
              <form onSubmit={handleAddSku} className="p-8 space-y-6">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Product Name</label>
                    <input name="skuName" type="text" placeholder="e.g. Organic Milk 500ml" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#22c55e] outline-none font-bold" required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Category</label>
                    <select name="category" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#22c55e] outline-none font-bold appearance-none">
                       <option>Dairy</option>
                       <option>Bakery</option>
                       <option>Fruits</option>
                       <option>Pantry</option>
                       <option>Beverages</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Opening Stock</label>
                    <input name="stock" type="number" placeholder="0" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#22c55e] outline-none font-bold" required />
                  </div>
                </div>
                <button 
                  type="submit"
                  disabled={isSavingSku}
                  className="w-full bg-[#22c55e] text-white py-5 rounded-[1.5rem] font-bold shadow-xl hover:bg-[#16a34a] transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
                >
                  {isSavingSku ? <Loader2 size={24} className="animate-spin" /> : <Save size={20} />}
                  {isSavingSku ? 'Initializing SKU...' : 'Save Product SKU'}
                </button>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default ManagerDashboard;
