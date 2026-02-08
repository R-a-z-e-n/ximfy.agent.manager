
import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { MOCK_EARNINGS, COLORS } from '../../constants';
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
import { 
  IndianRupee, 
  TrendingUp, 
  Calendar, 
  ArrowUpRight, 
  Download, 
  CreditCard, 
  Wallet, 
  ArrowDownLeft, 
  FileText, 
  ChevronRight, 
  CheckCircle2, 
  PlusCircle, 
  ArrowRightLeft,
  Smartphone,
  Building,
  ArrowRight,
  Loader2,
  X
} from 'lucide-react';

const EarningsPage: React.FC = () => {
  const [isExporting, setIsExporting] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [isWithdrawing, setIsWithdrawing] = useState(false);
  const [withdrawStep, setWithdrawStep] = useState(1); // 1: Amount/Method, 2: Success

  const stats = [
    { label: 'Weekly Gross', value: '₹' + MOCK_EARNINGS.weekly, trend: '+12.5%', color: 'text-green-500', icon: Wallet },
    { label: 'Today Total', value: '₹' + MOCK_EARNINGS.daily, trend: '-2.1%', color: 'text-red-500', icon: CreditCard },
  ];

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    }, 2000);
  };

  const handleDownloadDetailed = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      alert("Detailed financial report has been compiled and saved to your device.");
    }, 2500);
  };

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    setIsWithdrawing(true);
    setTimeout(() => {
      setIsWithdrawing(false);
      setWithdrawStep(2);
    }, 2000);
  };

  const closeWithdrawModal = () => {
    setShowWithdrawModal(false);
    setWithdrawStep(1);
    setWithdrawAmount('');
  };

  return (
    <Layout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black text-gray-800 tracking-tight">Ximfy Wallet</h1>
            <p className="text-gray-500 font-medium">Manage your earnings, UPI, and instant payouts</p>
          </div>
          <button 
            onClick={handleExport}
            disabled={isExporting}
            className={`flex items-center gap-2 px-8 py-3 rounded-2xl font-bold shadow-lg transition-all active:scale-95 disabled:opacity-50
              ${exportSuccess ? 'bg-green-500 text-white' : 'bg-gray-900 text-white hover:bg-black shadow-gray-200'}
            `}
          >
            {isExporting ? <Loader2 size={20} className="animate-spin" /> : exportSuccess ? <CheckCircle2 size={20}/> : <Download size={20} />}
            {isExporting ? 'Preparing...' : exportSuccess ? 'Statement Saved' : 'Export Statement'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Wallet Card */}
          <div className="lg:col-span-1 bg-[#14532d] text-white rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[400px]">
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-10">
                <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
                  <Wallet size={32} className="text-[#86efac]" />
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Wallet Status</p>
                  <div className="flex items-center gap-1.5 justify-end text-[#86efac]">
                    <CheckCircle2 size={12} />
                    <span className="text-[10px] font-black uppercase">Active</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-1">
                <p className="text-xs font-bold text-white/60 uppercase tracking-widest">Available Balance</p>
                <h3 className="text-5xl font-black tracking-tighter">₹{MOCK_EARNINGS.walletBalance}</h3>
              </div>
            </div>

            <div className="relative z-10 space-y-4 pt-10">
              <button 
                onClick={() => setShowWithdrawModal(true)}
                className="w-full bg-[#22c55e] hover:bg-white hover:text-[#14532d] py-5 rounded-2xl font-black text-sm shadow-xl transition-all flex items-center justify-center gap-2 group"
              >
                Instant Withdrawal <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <div className="flex gap-3">
                <div className="flex-1 p-4 bg-white/10 rounded-2xl border border-white/10 flex flex-col items-center gap-1">
                  <Smartphone size={16} className="text-[#86efac]" />
                  <span className="text-[9px] font-black uppercase tracking-tighter opacity-70">UPI Linked</span>
                </div>
                <div className="flex-1 p-4 bg-white/10 rounded-2xl border border-white/10 flex flex-col items-center gap-1">
                  <Building size={16} className="text-[#86efac]" />
                  <span className="text-[9px] font-black uppercase tracking-tighter opacity-70">Bank Ready</span>
                </div>
              </div>
            </div>

            {/* Decorative backgrounds */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-[#22c55e]/10 rounded-full blur-2xl" />
          </div>

          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 group hover:shadow-xl transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-green-50 rounded-2xl text-[#22c55e] group-hover:bg-[#22c55e] group-hover:text-white transition-colors">
                      <stat.icon size={24} />
                    </div>
                    <span className={`text-[10px] font-black ${stat.color} flex items-center gap-1 bg-gray-50 px-3 py-1.5 rounded-full uppercase tracking-widest`}>
                      {stat.trend} {stat.trend.startsWith('+') ? <ArrowUpRight size={14} /> : <ArrowDownLeft size={14} />}
                    </span>
                  </div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                  <h3 className="text-3xl font-black text-gray-800 tracking-tight">{stat.value}</h3>
                </div>
              ))}
            </div>

            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-black text-gray-800 tracking-tight">Earning History</h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 text-[9px] font-black uppercase text-gray-400">
                    <div className="w-2 h-2 bg-[#22c55e] rounded-full" /> Deliveries
                  </div>
                  <div className="flex items-center gap-1.5 text-[9px] font-black uppercase text-gray-400">
                    <div className="w-2 h-2 bg-[#14532d] rounded-full" /> Bonuses
                  </div>
                </div>
              </div>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={MOCK_EARNINGS.history}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" />
                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 11, fontWeight: 700}} dy={15} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 11, fontWeight: 700}} />
                    <Tooltip 
                      cursor={{fill: '#f0fdf4'}}
                      contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', padding: '15px'}}
                    />
                    <Bar dataKey="amount" fill="#22c55e" radius={[8, 8, 0, 0]} barSize={32}>
                      {MOCK_EARNINGS.history.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 6 ? '#14532d' : '#22c55e'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Transaction Ledger Section */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
           <div className="p-8 border-b border-gray-100 flex justify-between items-center">
             <div>
               <h3 className="text-xl font-black text-gray-800 tracking-tight">Activity Ledger</h3>
               <p className="text-xs font-medium text-gray-400">Detailed logs of credits and wallet transfers</p>
             </div>
             <button className="p-3 bg-gray-50 hover:bg-green-50 hover:text-[#22c55e] rounded-2xl transition-colors">
               <FileText size={20} />
             </button>
           </div>
           <div className="divide-y divide-gray-50">
             {MOCK_EARNINGS.transactions.map(tx => (
                <div key={tx.id} className="p-6 flex items-center justify-between hover:bg-gray-50/50 transition-colors group">
                  <div className="flex gap-5 items-center">
                    <div className={`p-4 rounded-2xl transition-all group-hover:scale-110 ${tx.amount > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                      {tx.amount > 0 ? <ArrowUpRight size={20} /> : <ArrowDownLeft size={20} />}
                    </div>
                    <div>
                      <p className="font-black text-gray-800">{tx.desc}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{tx.date}</p>
                        <span className="w-1 h-1 bg-gray-200 rounded-full" />
                        <p className="text-[10px] text-gray-400 font-mono">ID: {tx.id}</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-lg font-black ${tx.amount > 0 ? 'text-green-600' : 'text-gray-800'}`}>
                      {tx.amount > 0 ? '+' : ''}₹{Math.abs(tx.amount)}
                    </p>
                    <div className="flex items-center gap-1.5 justify-end mt-1">
                       <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                       <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">{tx.status}</span>
                    </div>
                  </div>
                </div>
              ))}
           </div>
           <div className="p-6 bg-gray-50/50 text-center">
             <button 
              onClick={handleDownloadDetailed}
              disabled={isDownloading}
              className="text-sm font-bold text-[#22c55e] hover:underline flex items-center gap-2 justify-center mx-auto"
             >
               {isDownloading && <Loader2 size={16} className="animate-spin" />}
               Download Detailed Financial Report
             </button>
           </div>
        </div>
      </div>

      {/* Withdrawal Modal */}
      {showWithdrawModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-black/60 backdrop-blur-md animate-in fade-in duration-300" onClick={closeWithdrawModal} />
           <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
              {withdrawStep === 1 ? (
                <>
                  <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-green-50/30">
                    <h2 className="text-2xl font-black text-gray-800 tracking-tight">Instant Payout</h2>
                    <button onClick={closeWithdrawModal} className="p-2 hover:bg-white rounded-full shadow-sm"><X size={24}/></button>
                  </div>
                  <form onSubmit={handleWithdraw} className="p-8 space-y-8">
                    <div className="space-y-4">
                       <div className="p-6 bg-[#14532d] rounded-3xl text-white relative overflow-hidden">
                          <p className="text-xs font-bold opacity-60 uppercase tracking-widest mb-1">Available to Withdraw</p>
                          <h4 className="text-3xl font-black">₹{MOCK_EARNINGS.walletBalance}</h4>
                          <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-10">
                            <Wallet size={64} />
                          </div>
                       </div>
                       
                       <div className="space-y-1">
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Enter Amount (₹)</label>
                          <input 
                            type="number" 
                            placeholder="0.00" 
                            max={MOCK_EARNINGS.walletBalance}
                            className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-[#22c55e] focus:bg-white rounded-2xl outline-none font-black text-2xl"
                            value={withdrawAmount}
                            onChange={(e) => setWithdrawAmount(e.target.value)}
                            required
                          />
                       </div>

                       <div className="space-y-3">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Choose Destination</p>
                          <div className="grid grid-cols-2 gap-4">
                             <div className="p-5 bg-green-50 border-2 border-[#22c55e] rounded-2xl cursor-pointer">
                                <Smartphone className="text-[#22c55e] mb-2" size={24} />
                                <p className="font-bold text-gray-800 text-sm">UPI Transfer</p>
                                <p className="text-[10px] text-gray-400 font-medium">rajesh@okaxis</p>
                             </div>
                             <div className="p-5 bg-gray-50 border-2 border-transparent hover:border-gray-200 rounded-2xl cursor-pointer">
                                <Building className="text-gray-400 mb-2" size={24} />
                                <p className="font-bold text-gray-800 text-sm">Bank Account</p>
                                <p className="text-[10px] text-gray-400 font-medium">HDFC **** 4201</p>
                             </div>
                          </div>
                       </div>
                    </div>

                    <button 
                      type="submit"
                      disabled={isWithdrawing || !withdrawAmount}
                      className="w-full bg-[#14532d] text-white py-5 rounded-[2rem] font-black shadow-xl hover:bg-black transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
                    >
                      {isWithdrawing ? <Loader2 size={24} className="animate-spin" /> : <ArrowRightLeft size={20} />}
                      {isWithdrawing ? 'Processing Transfer...' : 'Initiate Instant Payout'}
                    </button>
                  </form>
                </>
              ) : (
                <div className="p-12 text-center space-y-6">
                   <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto text-[#22c55e] animate-bounce">
                      <CheckCircle2 size={48} />
                   </div>
                   <div>
                      <h3 className="text-3xl font-black text-gray-800">Transfer Successful!</h3>
                      <p className="text-gray-500 mt-2">₹{withdrawAmount} has been credited to your linked UPI account instantly.</p>
                   </div>
                   <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col gap-2">
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-gray-400">Reference ID:</span>
                        <span className="text-gray-800">TRF-992210034</span>
                      </div>
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-gray-400">Timestamp:</span>
                        <span className="text-gray-800">Just Now</span>
                      </div>
                   </div>
                   <button 
                    onClick={closeWithdrawModal}
                    className="w-full bg-gray-900 text-white py-4 rounded-2xl font-black shadow-lg"
                   >
                     Back to Wallet
                   </button>
                </div>
              )}
           </div>
        </div>
      )}
    </Layout>
  );
};

export default EarningsPage;
