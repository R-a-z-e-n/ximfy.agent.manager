
import React, { useState } from 'react';
import { XimfyLogo } from '../../components/Brand';
import { Mail, Lock, ArrowRight, UserPlus, LogIn, Phone, AlertCircle, ChevronDown, X, CheckCircle2, ArrowLeft, Loader2, Building2 } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { COLORS } from '../../constants';

const COUNTRY_CODES = [
  { code: '+91', country: 'IN' },
  { code: '+1', country: 'US' },
  { code: '+44', country: 'UK' },
  { code: '+971', country: 'UAE' },
];

const AuthPage: React.FC<{ onAuth: () => void }> = ({ onAuth }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [countryCode, setCountryCode] = useState('+91');
  const [showCodes, setShowCodes] = useState(false);
  
  // Password Reset States
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);
  const [resetError, setResetError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: '',
    loginIdentifier: '', // Email or Phone for login
  });

  const navigate = useNavigate();

  const validate = () => {
    if (mode === 'login') {
      if (!formData.loginIdentifier) return "Please enter your email or phone number.";
      if (!formData.password) return "Password is required.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(formData.email)) return "Enter a valid email address.";
      if (!/^\d{10}$/.test(formData.phone)) return "Phone number must be 10 digits.";
      
      const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).+$/;
      if (!passRegex.test(formData.password)) {
        return "Password must include uppercase, lowercase, numbers, and symbols.";
      }
    }
    return null;
  };

  const handleAction = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (mode === 'login') {
        onAuth();
        navigate('/dashboard');
      } else {
        // Carry data to onboarding if needed or just navigate
        navigate('/signup');
      }
    }, 1200);
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setResetError(null);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(resetEmail)) {
      setResetError("Please enter a valid email address.");
      return;
    }
    setResetLoading(true);
    setTimeout(() => {
      setResetLoading(false);
      setResetSuccess(true);
    }, 1500);
  };

  const closeResetModal = () => {
    setShowForgotPassword(false);
    setResetSuccess(false);
    setResetEmail('');
    setResetError(null);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-4 relative">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <XimfyLogo size="lg" className="justify-center mb-2" />
          <p className="text-gray-500 font-medium tracking-tight">Logistics simplified for partners</p>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="p-8 space-y-6">
            <div className="text-center space-y-1">
              <h2 className="text-2xl font-black text-gray-800 tracking-tight">
                {mode === 'login' ? 'Welcome Back' : 'Join the Fleet'}
              </h2>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">
                {mode === 'login' ? 'Sign in to your partner account' : 'Create your partner profile to start'}
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-100 p-4 rounded-2xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                <AlertCircle className="text-red-500 shrink-0 mt-0.5" size={18} />
                <p className="text-xs text-red-600 font-semibold leading-relaxed">{error}</p>
              </div>
            )}

            <form onSubmit={handleAction} className="space-y-4">
              {mode === 'login' ? (
                <>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Email or Mobile</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#8B31B1]">
                        <UserPlus size={18} />
                      </div>
                      <input 
                        type="text" 
                        placeholder="e.g. name@work.com"
                        className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#8B31B1] focus:bg-white outline-none transition-all font-medium"
                        value={formData.loginIdentifier}
                        onChange={(e) => setFormData({...formData, loginIdentifier: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Work Email</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#8B31B1]">
                        <Mail size={18} />
                      </div>
                      <input 
                        type="email" 
                        placeholder="name@ximfy.com"
                        className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#8B31B1] focus:bg-white outline-none transition-all font-medium"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Mobile Number</label>
                    <div className="flex gap-2">
                       <div className="relative">
                        <button 
                          type="button"
                          onClick={() => setShowCodes(!showCodes)}
                          className="h-full px-4 bg-gray-50 border border-gray-100 rounded-2xl flex items-center gap-2 text-sm font-bold text-gray-700 hover:bg-gray-100 transition-colors"
                        >
                          {countryCode} <ChevronDown size={14} className="opacity-50" />
                        </button>
                        {showCodes && (
                          <div className="absolute top-full left-0 mt-2 w-32 bg-white border border-gray-100 rounded-2xl shadow-xl z-50 py-2 animate-in fade-in zoom-in-95 duration-200">
                            {COUNTRY_CODES.map((c) => (
                              <button
                                key={c.code}
                                type="button"
                                onClick={() => { setCountryCode(c.code); setShowCodes(false); }}
                                className="w-full px-4 py-2 text-left text-sm font-bold text-gray-600 hover:bg-violet-50 hover:text-[#8B31B1] transition-colors"
                              >
                                {c.code} ({c.country})
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="relative group flex-1">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#8B31B1]">
                          <Phone size={18} />
                        </div>
                        <input 
                          type="tel" 
                          placeholder="10-digit number"
                          className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#8B31B1] focus:bg-white outline-none transition-all font-medium"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}

              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#8B31B1]">
                    <Lock size={18} />
                  </div>
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#8B31B1] focus:bg-white outline-none transition-all font-medium"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    required
                  />
                </div>
                {mode === 'login' && (
                  <div className="text-right">
                    <button 
                      type="button" 
                      onClick={() => setShowForgotPassword(true)}
                      className="text-xs font-bold text-[#8B31B1] hover:underline transition-all"
                    >
                      Forgot Password?
                    </button>
                  </div>
                )}
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-[#8B31B1] hover:bg-black text-white py-4 rounded-2xl font-bold shadow-lg shadow-violet-100 transition-all flex items-center justify-center gap-2 disabled:opacity-70 group active:scale-95"
              >
                {loading ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  <>
                    {mode === 'login' ? 'Sign In to Portal' : 'Create Partner Account'} 
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            <div className="pt-4 text-center">
              {mode === 'login' ? (
                <p className="text-sm text-gray-500 font-medium">
                  New to Ximfy?{' '}
                  <button 
                    onClick={() => { setMode('register'); setError(null); }}
                    className="text-[#8B31B1] font-black hover:underline"
                  >
                    Register as Partner
                  </button>
                </p>
              ) : (
                <p className="text-sm text-gray-500 font-medium">
                  Already have an account?{' '}
                  <button 
                    onClick={() => { setMode('login'); setError(null); }}
                    className="text-[#8B31B1] font-black hover:underline"
                  >
                    Sign In instead
                  </button>
                </p>
              )}
            </div>
          </div>

          <div className="px-8 pb-8 text-center space-y-4">
             <div className="relative">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
                <div className="relative flex justify-center text-[10px] uppercase font-black tracking-widest"><span className="bg-white px-3 text-gray-400">Official Channels</span></div>
              </div>
              <Link 
                to="/manager/auth" 
                className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-[#8B31B1] transition-colors bg-gray-50 px-6 py-3 rounded-xl border border-gray-100"
              >
                <Building2 size={16} /> Warehouse Manager Portal
              </Link>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotPassword && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="relative bg-white w-full max-w-sm rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <button 
              onClick={closeResetModal}
              className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full text-gray-400 transition-colors"
            >
              <X size={20} />
            </button>
            
            <div className="p-8 pt-10 text-center">
              {!resetSuccess ? (
                <>
                  <div className="w-16 h-16 bg-violet-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-[#8B31B1]">
                    <Lock size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2 tracking-tight">Recover Password</h3>
                  <p className="text-sm text-gray-500 mb-8 leading-relaxed font-medium">
                    Enter your registered email to receive a secure password reset link.
                  </p>
                  
                  <form onSubmit={handleForgotPassword} className="space-y-6 text-left">
                    {resetError && (
                      <div className="bg-red-50 border border-red-100 p-3 rounded-xl flex items-center gap-2 text-[10px] font-black uppercase text-red-600 tracking-widest">
                        <AlertCircle size={14} /> {resetError}
                      </div>
                    )}
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Work Email</label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#8B31B1]">
                          <Mail size={18} />
                        </div>
                        <input 
                          type="email" 
                          placeholder="name@example.com"
                          className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#8B31B1] focus:bg-white outline-none transition-all font-bold"
                          value={resetEmail}
                          onChange={(e) => setResetEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    
                    <button 
                      type="submit"
                      disabled={resetLoading || !resetEmail}
                      className="w-full bg-black text-white py-4 rounded-2xl font-bold shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 group active:scale-95"
                    >
                      {resetLoading ? <Loader2 className="animate-spin" size={20} /> : (
                        <>
                          Send Reset Link <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </form>
                </>
              ) : (
                <div className="animate-in fade-in zoom-in duration-500 space-y-6">
                  <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center mx-auto text-green-500">
                    <CheckCircle2 size={48} className="animate-bounce" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-gray-800 mb-2 tracking-tight">Request Sent</h3>
                    <p className="text-sm text-gray-500 leading-relaxed font-medium">
                      A reset link has been sent to <span className="font-bold text-gray-800">{resetEmail}</span>.
                    </p>
                  </div>
                  <button 
                    onClick={closeResetModal}
                    className="w-full bg-[#8B31B1] text-white py-4 rounded-2xl font-bold shadow-xl transition-all active:scale-95"
                  >
                    Back to Sign In
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuthPage;
