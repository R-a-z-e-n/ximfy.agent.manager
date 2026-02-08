
import React, { useState } from 'react';
import { XimfyLogo } from '../../components/Brand';
import { Mail, Lock, ArrowRight, Building2, ShieldCheck, LogIn, AlertCircle, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ManagerAuth: React.FC<{ onAuth: () => void }> = ({ onAuth }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    warehouseCode: ''
  });

  const navigate = useNavigate();

  const handleAction = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Mock verification
    setTimeout(() => {
      if (formData.email.includes('@ximfy.com') || !isLogin) {
        onAuth();
        navigate('/manager/dashboard');
      } else {
        setLoading(false);
        setError("Only official Ximfy Warehouse credentials are permitted.");
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-[#14532d] text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 shadow-xl">
            <ShieldCheck size={14} /> Administrative Portal
          </div>
          <XimfyLogo size="lg" className="justify-center mb-2" />
          <p className="text-gray-500 font-medium">Warehouse Management & Logistics Control</p>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100">
          <div className="flex border-b border-gray-100">
            <button 
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-5 text-sm font-bold transition-all flex items-center justify-center gap-2 ${isLogin ? 'text-[#22c55e] border-b-2 border-[#22c55e] bg-green-50/30' : 'text-gray-400'}`}
            >
              Manager Login
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-5 text-sm font-bold transition-all flex items-center justify-center gap-2 ${!isLogin ? 'text-[#22c55e] border-b-2 border-[#22c55e] bg-green-50/30' : 'text-gray-400'}`}
            >
              New Warehouse
            </button>
          </div>

          <form onSubmit={handleAction} className="p-8 space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-100 p-4 rounded-2xl flex items-start gap-3">
                <AlertCircle className="text-red-500 shrink-0 mt-0.5" size={18} />
                <p className="text-xs text-red-600 font-semibold">{error}</p>
              </div>
            )}

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Work Email</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#22c55e]">
                    <Mail size={18} />
                  </div>
                  <input 
                    type="email" 
                    placeholder="manager@ximfy.com" 
                    className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#22c55e] focus:bg-white outline-none transition-all font-medium"
                    required
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              {!isLogin && (
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Warehouse Hub Code</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#22c55e]">
                      <Building2 size={18} />
                    </div>
                    <input 
                      type="text" 
                      placeholder="HUB-XXXX" 
                      className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#22c55e] focus:bg-white outline-none transition-all font-medium uppercase"
                      required
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Secure Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#22c55e]">
                    <Lock size={18} />
                  </div>
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#22c55e] focus:bg-white outline-none transition-all font-medium"
                    required
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <button 
              disabled={loading}
              className="w-full bg-[#14532d] hover:bg-black text-white py-4 rounded-2xl font-bold shadow-xl shadow-green-100 transition-all flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : (
                <>
                  {isLogin ? 'Manager Authorization' : 'Initialize Hub Control'} <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          <div className="px-8 pb-8 text-center">
             <button 
                onClick={() => navigate('/login')}
                className="text-xs font-bold text-gray-400 hover:text-[#22c55e] transition-colors"
             >
                Agent Portal Access? Click here
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerAuth;
