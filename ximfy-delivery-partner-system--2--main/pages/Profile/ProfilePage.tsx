
import React, { useState, useRef } from 'react';
import Layout from '../../components/Layout';
import { User, Truck, Building2, ShieldCheck, Mail, Phone, MapPin, Edit3, Settings, Shield, BellRing, LogOut, ChevronRight, FileText, CheckCircle, Camera, X, Loader2, Save, FileCheck, Award, Calendar, Smartphone } from 'lucide-react';
import { XimfyLogo } from '../../components/Brand';
import { useNavigate } from 'react-router-dom';
import { COLORS } from '../../constants';

const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  
  const [preferences, setPreferences] = useState({
    sms: true,
    email: true,
    darkMode: false,
    liveTracking: true
  });

  const handleLogout = () => {
    navigate('/login');
  };

  const handleSafetyAction = (action: string) => {
    alert(`Safety Protocol: ${action} request initiated. A security link has been sent to your verified mobile number.`);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => setProfilePhoto(event.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const togglePreference = (key: keyof typeof preferences) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setActiveModal(null);
    }, 1500);
  };

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in duration-500 max-w-5xl mx-auto pb-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="text-3xl font-black text-gray-800 tracking-tight">Partner Settings</h1>
            <p className="text-gray-500 font-medium">Verified identity and financial configuration</p>
          </div>
          <button 
            onClick={() => setActiveModal('personal')}
            className="flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold shadow-2xl hover:bg-black transition-all active:scale-95"
          >
            <Edit3 size={18} /> Update General Info
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-green-50/50 rounded-bl-full -z-0" />
              <div className="flex flex-col md:flex-row gap-10 items-center md:items-start relative z-10">
                <div className="relative group">
                  <div className="w-36 h-36 bg-green-100 rounded-[2.5rem] flex items-center justify-center relative border-4 border-white shadow-2xl overflow-hidden transition-all group-hover:scale-105">
                    {profilePhoto ? (
                      <img src={profilePhoto} className="w-full h-full object-cover" alt="Profile" />
                    ) : (
                      <User size={64} className="text-[#22c55e]" />
                    )}
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                    >
                      <Camera className="text-white" size={32} />
                    </button>
                    <input ref={fileInputRef} type="file" className="hidden" accept="image/*" onChange={handlePhotoUpload} />
                  </div>
                  <div 
                    className="absolute -bottom-2 -right-2 text-white p-2.5 rounded-2xl border-4 border-white shadow-lg animate-bounce"
                    style={{ backgroundColor: COLORS.leafGreen }}
                  >
                    <ShieldCheck size={20} className="text-gray-900" />
                  </div>
                </div>
                
                <div className="space-y-6 flex-1 w-full text-center md:text-left">
                  <div>
                    <h2 className="text-4xl font-black text-gray-800 tracking-tighter">Rajesh Prakash</h2>
                    <p className="font-black uppercase text-xs tracking-widest mt-1 flex items-center justify-center md:justify-start gap-2" style={{ color: '#059669' }}>
                      <CheckCircle size={16} /> Gold Tier Verified Partner #5922
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 text-gray-600 p-4 bg-gray-50 rounded-2xl hover:bg-white border border-transparent hover:border-green-100 transition-all group">
                      <Mail size={18} className="text-[#22c55e] group-hover:scale-110 transition-transform" />
                      <span className="font-bold text-sm truncate">rajesh.p@ximfy.com</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-600 p-4 bg-gray-50 rounded-2xl hover:bg-white border border-transparent hover:border-green-100 transition-all group">
                      <Phone size={18} className="text-[#22c55e] group-hover:scale-110 transition-transform" />
                      <span className="font-bold text-sm">+91 98765 43210</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-600 p-4 bg-gray-50 rounded-2xl hover:bg-white border border-transparent hover:border-green-100 transition-all group md:col-span-2">
                      <MapPin size={18} className="text-[#22c55e] group-hover:scale-110 transition-transform" />
                      <span className="font-bold text-sm">Pune South District, Maharashtra 411014</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Wallet & Payout Card */}
              <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 space-y-6 hover:shadow-xl transition-all group">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-green-50 rounded-2xl text-[#22c55e] group-hover:bg-[#22c55e] group-hover:text-white transition-colors">
                      <Smartphone size={24} />
                    </div>
                    <h3 className="font-black text-gray-800 tracking-tight">Ximfy Wallet</h3>
                  </div>
                  <button 
                    onClick={() => navigate('/earnings')}
                    className="text-[#22c55e] p-2 hover:bg-green-100 rounded-xl transition-all"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Linked UPI ID</p>
                    <p className="font-black text-gray-800">rajesh@okaxis</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Primary Bank</p>
                    <p className="font-black text-gray-800">HDFC Bank India (Verified)</p>
                  </div>
                  <div className="flex items-center gap-2 mt-2 text-xs font-black uppercase tracking-widest" style={{ color: '#059669' }}>
                    <CheckCircle size={16} /> Instant Payouts Enabled
                  </div>
                </div>
              </div>

              {/* Vehicle Detail Card */}
              <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 space-y-6 hover:shadow-xl transition-all group">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-green-50 rounded-2xl text-[#22c55e] group-hover:bg-[#22c55e] group-hover:text-white transition-colors">
                      <Truck size={24} />
                    </div>
                    <h3 className="font-black text-gray-800 tracking-tight">Active Vehicle</h3>
                  </div>
                  <button 
                    onClick={() => setActiveModal('vehicle')}
                    className="text-[#22c55e] p-2 hover:bg-green-100 rounded-xl transition-all"
                  >
                    <Edit3 size={18} />
                  </button>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Make & Model</p>
                    <p className="font-black text-gray-800">Honda Activa 6G (Matte Grey)</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Registration #</p>
                    <p className="font-black text-gray-800">MH 12 AB 5922</p>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="px-3 py-1 text-[10px] font-black rounded-lg uppercase tracking-widest" style={{ backgroundColor: COLORS.leafGreen, color: '#064E3B' }}>INSURED</span>
                    <span className="px-3 py-1 bg-green-100 text-[#22c55e] text-[10px] font-black rounded-lg uppercase tracking-widest">EMISSION OK</span>
                  </div>
                </div>
              </div>
            </div>

            {/* KYC & Verification Status Section */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 space-y-8">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl text-gray-900" style={{ backgroundColor: COLORS.leafGreen }}>
                    <Award size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 tracking-tight">KYC & Verification Status</h3>
                </div>
                <span 
                  className="px-4 py-1.5 text-[10px] font-black rounded-full uppercase tracking-widest flex items-center gap-1.5 shadow-sm border border-black/5"
                  style={{ backgroundColor: COLORS.leafGreen, color: '#064E3B' }}
                >
                  <CheckCircle size={14} /> Fully Verified
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 rounded-3xl bg-green-50/50 border border-green-100 space-y-2">
                  <Award className="text-[#22c55e]" size={20} />
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Membership Tier</p>
                  <p className="text-lg font-black text-[#14532d]">Gold Tier</p>
                </div>
                <div className="p-5 rounded-3xl bg-blue-50/50 border border-blue-100 space-y-2">
                  <Calendar className="text-blue-500" size={20} />
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Verification Date</p>
                  <p className="text-lg font-black text-blue-900">12 Jan 2025</p>
                </div>
                <div className="p-5 rounded-3xl border space-y-2" style={{ backgroundColor: `${COLORS.leafGreen}20`, borderColor: COLORS.leafGreen }}>
                  <FileCheck style={{ color: '#059669' }} size={20} />
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Documents Status</p>
                  <p className="text-lg font-black" style={{ color: '#064E3B' }}>4/4 Validated</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#14532d] text-white rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden group">
              <div className="relative z-10 space-y-8">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/10 rounded-2xl shadow-inner"><Shield size={24} className="text-[#86efac]" /></div>
                  <h3 className="text-xl font-bold">Safety Center</h3>
                </div>
                <div className="space-y-4">
                  <button 
                    onClick={() => handleSafetyAction('Change Security Pin')}
                    className="w-full py-4 px-6 bg-white/5 border border-white/10 rounded-[1.25rem] font-bold text-sm text-left hover:bg-white/10 transition-all flex items-center justify-between group/item"
                  >
                    Change Security Pin <ChevronRight size={18} className="opacity-40 group-hover/item:translate-x-1 transition-transform" />
                  </button>
                  <button 
                    onClick={() => handleSafetyAction('Managed Devices Review')}
                    className="w-full py-4 px-6 bg-white/5 border border-white/10 rounded-[1.25rem] font-bold text-sm text-left hover:bg-white/10 transition-all flex items-center justify-between group/item"
                  >
                    Managed Devices <ChevronRight size={18} className="opacity-40 group-hover/item:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-all duration-700" />
            </div>

            <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100">
              <h3 className="font-black text-gray-800 mb-8 flex items-center gap-3 tracking-tight">
                <BellRing size={20} className="text-[#22c55e]" /> PREFERENCES
              </h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center group cursor-pointer" onClick={() => togglePreference('sms')}>
                  <span className="text-sm font-bold text-gray-600 group-hover:text-gray-900 transition-colors">SMS Updates</span>
                  <div className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${preferences.sms ? 'bg-[#22c55e]' : 'bg-gray-200'}`}>
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${preferences.sms ? 'translate-x-7' : 'translate-x-1'}`} />
                  </div>
                </div>
                <div className="flex justify-between items-center group cursor-pointer" onClick={() => togglePreference('email')}>
                  <span className="text-sm font-bold text-gray-600 group-hover:text-gray-900 transition-colors">Critical Emails</span>
                  <div className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${preferences.email ? 'bg-[#22c55e]' : 'bg-gray-200'}`}>
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${preferences.email ? 'translate-x-7' : 'translate-x-1'}`} />
                  </div>
                </div>
                <div className="flex justify-between items-center group cursor-pointer" onClick={() => togglePreference('liveTracking')}>
                  <span className="text-sm font-bold text-gray-600 group-hover:text-gray-900 transition-colors">Live Location</span>
                  <div className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${preferences.liveTracking ? 'bg-[#22c55e]' : 'bg-gray-200'}`}>
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${preferences.liveTracking ? 'translate-x-7' : 'translate-x-1'}`} />
                  </div>
                </div>
                <div className="flex justify-between items-center group cursor-pointer" onClick={() => togglePreference('darkMode')}>
                  <span className="text-sm font-bold text-gray-600 group-hover:text-gray-900 transition-colors">Interface Theme</span>
                  <div className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${preferences.darkMode ? 'bg-[#14532d]' : 'bg-gray-200'}`}>
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${preferences.darkMode ? 'translate-x-7' : 'translate-x-1'}`} />
                  </div>
                </div>
              </div>
            </div>

            <button 
              onClick={handleLogout}
              className="w-full py-5 bg-red-50 text-red-600 rounded-[1.5rem] font-bold text-sm hover:bg-red-100 transition-all flex items-center justify-center gap-3 border border-red-100 active:scale-95"
            >
              <LogOut size={20} /> Secure Logout
            </button>
          </div>
        </div>
      </div>

      {/* Global Modal for Updates */}
      {activeModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md animate-in fade-in duration-300" onClick={() => setActiveModal(null)} />
          <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-green-50/30">
              <h2 className="text-2xl font-black text-gray-800 tracking-tight">
                {activeModal === 'personal' && 'Update Profile'}
                {activeModal === 'vehicle' && 'Update Vehicle'}
                {activeModal === 'payout' && 'Update Bank'}
              </h2>
              <button onClick={() => setActiveModal(null)} className="p-2 hover:bg-white rounded-full shadow-sm"><X size={24}/></button>
            </div>
            <form onSubmit={handleUpdate} className="p-8 space-y-6">
              <div className="space-y-4">
                {activeModal === 'personal' && (
                  <>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Full Name</label>
                      <input type="text" defaultValue="Rajesh Prakash" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#22c55e] outline-none font-bold" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Phone</label>
                      <input type="tel" defaultValue="+91 98765 43210" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#22c55e] outline-none font-bold" />
                    </div>
                  </>
                )}
                {activeModal === 'vehicle' && (
                  <>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Vehicle Make</label>
                      <input type="text" defaultValue="Honda Activa 6G" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#22c55e] outline-none font-bold" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Reg Number</label>
                      <input type="text" defaultValue="MH 12 AB 5922" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#22c55e] outline-none font-bold uppercase" />
                    </div>
                  </>
                )}
                {activeModal === 'payout' && (
                  <>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">IFSC Code</label>
                      <input type="text" defaultValue="HDFC0001234" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#22c55e] outline-none font-bold uppercase" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Account #</label>
                      <input type="password" placeholder="Re-enter to confirm change" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#22c55e] outline-none font-bold" />
                    </div>
                  </>
                )}
              </div>
              <button 
                type="submit"
                disabled={isSaving}
                className="w-full bg-[#22c55e] text-white py-5 rounded-[1.5rem] font-bold shadow-xl hover:bg-[#16a34a] transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
              >
                {isSaving ? <Loader2 size={24} className="animate-spin" /> : <Save size={20} />}
                {isSaving ? 'Synchronizing...' : 'Apply Changes'}
              </button>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default ProfilePage;
