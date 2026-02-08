
import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { MOCK_DELIVERIES } from '../../constants';
import { 
  Truck, 
  Search, 
  Filter, 
  MapPin, 
  Navigation, 
  X, 
  Check, 
  Loader2, 
  CheckCircle2, 
  PackageCheck, 
  StickyNote, 
  Save, 
  ChevronDown, 
  FileText 
} from 'lucide-react';

const DeliveriesPage: React.FC = () => {
  // Extend mock deliveries with potential notes and toggle state
  const [deliveries, setDeliveries] = useState(MOCK_DELIVERIES.map(d => ({ 
    ...d, 
    note: '', 
    isNoteOpen: false,
    isNoteSaving: false 
  })));
  
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);
  const [actionStatus, setActionStatus] = useState<{ type: string; id: string } | null>(null);
  const [activeFilters, setActiveFilters] = useState({
    distance: 'any',
    earnings: 'any',
    time: 'any'
  });

  const filteredDeliveries = deliveries.filter(d => {
    const matchesSearch = d.customerName.toLowerCase().includes(search.toLowerCase()) || d.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filter === 'ALL' || d.status === filter;
    
    let matchesEarnings = true;
    if (activeFilters.earnings === 'high') matchesEarnings = d.earnings > 60;
    if (activeFilters.earnings === 'low') matchesEarnings = d.earnings <= 60;

    return matchesSearch && matchesStatus && matchesEarnings;
  });

  const toggleFilter = (category: string, value: string) => {
    setActiveFilters(prev => ({ ...prev, [category]: value }));
  };

  const handleNavigate = (id: string, address: string) => {
    setActionStatus({ type: 'navigate', id });
    
    setDeliveries(prev => prev.map(d => 
      d.id === id && d.status === 'ASSIGNED' ? { ...d, status: 'TRANSIT' as any } : d
    ));

    const encodedAddress = encodeURIComponent(address);
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`;
    
    setTimeout(() => {
      setActionStatus(null);
      window.open(mapsUrl, '_blank');
    }, 800);
  };

  const handleComplete = (id: string) => {
    setActionStatus({ type: 'complete', id });
    
    setTimeout(() => {
      setDeliveries(prev => prev.map(d => 
        d.id === id ? { ...d, status: 'DELIVERED' as any } : d
      ));
      setActionStatus(null);
    }, 1200);
  };

  const toggleNote = (id: string) => {
    setDeliveries(prev => prev.map(d => 
      d.id === id ? { ...d, isNoteOpen: !d.isNoteOpen } : d
    ));
  };

  const updateNoteText = (id: string, text: string) => {
    setDeliveries(prev => prev.map(d => 
      d.id === id ? { ...d, note: text } : d
    ));
  };

  const saveNote = (id: string) => {
    setDeliveries(prev => prev.map(d => 
      d.id === id ? { ...d, isNoteSaving: true } : d
    ));

    // Simulate saving to DB
    setTimeout(() => {
      setDeliveries(prev => prev.map(d => 
        d.id === id ? { ...d, isNoteSaving: false, isNoteOpen: false } : d
      ));
    }, 1000);
  };

  return (
    <Layout>
      <div className="space-y-6 animate-in fade-in duration-500 relative">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Order Management</h1>
            <p className="text-gray-500 font-medium">Track your assigned routes and completed runs</p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:flex-none">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search orders..." 
                className="pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl w-full focus:ring-2 focus:ring-[#22c55e] outline-none transition-all font-medium"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button 
              onClick={() => setShowFilterDrawer(true)}
              className={`p-3 bg-white border border-gray-200 rounded-xl hover:bg-green-50 hover:border-[#22c55e] transition-all relative ${showFilterDrawer ? 'bg-green-50 border-[#22c55e]' : ''}`}
            >
              <Filter size={20} className={showFilterDrawer ? 'text-[#22c55e]' : 'text-gray-600'} />
              {(activeFilters.distance !== 'any' || activeFilters.earnings !== 'any') && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#22c55e] rounded-full border-2 border-white"></span>
              )}
            </button>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {['ALL', 'ASSIGNED', 'TRANSIT', 'DELIVERED'].map((status) => (
            <button 
              key={status}
              onClick={() => setFilter(status)}
              className={`px-6 py-2.5 rounded-full font-bold text-sm transition-all border whitespace-nowrap
                ${filter === status ? 'bg-[#22c55e] text-white border-[#22c55e] shadow-lg shadow-green-200' : 'bg-white text-gray-400 border-gray-100 hover:border-[#22c55e]'}
              `}
            >
              {status.charAt(0) + status.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredDeliveries.length > 0 ? filteredDeliveries.map((delivery) => (
            <div key={delivery.id} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between group overflow-hidden">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-green-50 rounded-2xl text-[#22c55e]">
                    <Truck size={24} />
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => toggleNote(delivery.id)}
                      className={`p-2 rounded-xl border transition-all ${delivery.note ? 'bg-amber-50 border-amber-200 text-amber-600' : 'bg-gray-50 border-gray-100 text-gray-400 hover:text-amber-600 hover:border-amber-200'}`}
                      title="Add Delivery Note"
                    >
                      <StickyNote size={18} />
                    </button>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest
                      ${delivery.status === 'ASSIGNED' ? 'bg-blue-50 text-blue-700' : 
                        delivery.status === 'TRANSIT' ? 'bg-amber-50 text-amber-600' : 
                        'bg-emerald-50 text-emerald-700'}
                    `}>
                      {delivery.status}
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{delivery.customerName}</h3>
                  <p className="text-xs text-gray-400 font-bold tracking-widest">ORDER #{delivery.id.split('-')[1]}</p>
                </div>
                <div className="flex items-start gap-2 text-gray-600 text-sm">
                  <MapPin className="shrink-0 mt-0.5 text-[#22c55e]" size={16} />
                  <p className="font-medium leading-relaxed">{delivery.address}</p>
                </div>

                {/* Expanded Notes Section */}
                {delivery.isNoteOpen && (
                  <div className="mt-4 p-4 bg-amber-50/50 rounded-2xl border border-amber-100 animate-in slide-in-from-top-2 duration-300">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText size={14} className="text-amber-600" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-amber-700">Internal Instruction/Note</span>
                    </div>
                    <textarea 
                      className="w-full p-3 bg-white border border-amber-100 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-amber-200 transition-all resize-none h-20"
                      placeholder="Enter specific details for this delivery (e.g., gate code, bell issues...)"
                      value={delivery.note}
                      onChange={(e) => updateNoteText(delivery.id, e.target.value)}
                    />
                    <div className="mt-3 flex justify-end gap-2">
                      <button 
                        onClick={() => toggleNote(delivery.id)}
                        className="px-4 py-2 text-[10px] font-black uppercase text-gray-400 hover:text-gray-600"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={() => saveNote(delivery.id)}
                        disabled={delivery.isNoteSaving}
                        className="bg-amber-600 text-white px-4 py-2 rounded-lg font-black text-[10px] uppercase tracking-widest flex items-center gap-2 shadow-md shadow-amber-100 active:scale-95 disabled:opacity-50"
                      >
                        {delivery.isNoteSaving ? <Loader2 size={12} className="animate-spin" /> : <Save size={12} />}
                        Save Note
                      </button>
                    </div>
                  </div>
                )}

                {/* Collapsed Note Snippet */}
                {!delivery.isNoteOpen && delivery.note && (
                  <div className="mt-2 p-3 bg-amber-50 rounded-xl border border-amber-100/50 flex items-center justify-between group/note cursor-pointer" onClick={() => toggleNote(delivery.id)}>
                    <div className="flex items-center gap-2 truncate">
                      <StickyNote size={14} className="text-amber-600 shrink-0" />
                      <p className="text-xs text-amber-800 font-medium truncate">{delivery.note}</p>
                    </div>
                    <ChevronDown size={14} className="text-amber-300 group-hover/note:text-amber-600 transition-colors" />
                  </div>
                )}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Earned</p>
                  <p className="text-2xl font-black text-[#14532d]">₹{delivery.earnings}</p>
                </div>
                <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                  {delivery.status === 'ASSIGNED' && (
                    <button 
                      onClick={() => handleNavigate(delivery.id, delivery.address)}
                      className="flex-1 sm:flex-none bg-[#22c55e] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-green-100 flex items-center justify-center gap-2 group-hover:scale-105 transition-transform active:scale-95 disabled:opacity-50"
                      disabled={!!actionStatus}
                    >
                      {actionStatus?.type === 'navigate' && actionStatus.id === delivery.id ? <Loader2 size={18} className="animate-spin" /> : <Navigation size={18} />}
                      Navigate to Destination
                    </button>
                  )}

                  {delivery.status === 'TRANSIT' && (
                    <>
                      <button 
                        onClick={() => handleNavigate(delivery.id, delivery.address)}
                        className="flex-1 sm:flex-none bg-white border border-[#22c55e] text-[#22c55e] px-4 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-green-50 transition-colors"
                        disabled={!!actionStatus}
                      >
                        <Navigation size={16} />
                      </button>
                      <button 
                        onClick={() => handleComplete(delivery.id)}
                        className="flex-1 sm:flex-none bg-[#14532d] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
                        disabled={!!actionStatus}
                      >
                        {actionStatus?.type === 'complete' && actionStatus.id === delivery.id ? <Loader2 size={18} className="animate-spin" /> : <PackageCheck size={18} />}
                        Complete Delivery
                      </button>
                    </>
                  )}

                  {delivery.status === 'DELIVERED' && (
                    <div className="flex items-center gap-2 text-green-600 bg-green-50 px-5 py-3 rounded-xl border border-green-100 font-black text-[10px] uppercase tracking-widest shadow-sm">
                       <CheckCircle2 size={18} /> Run Completed
                    </div>
                  )}
                </div>
              </div>
            </div>
          )) : (
            <div className="col-span-full py-20 text-center">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="text-gray-200" size={32} />
              </div>
              <h3 className="text-lg font-bold text-gray-800">No matching orders</h3>
              <p className="text-gray-400 text-sm">Try adjusting your filters to find more work.</p>
            </div>
          )}
        </div>

        {/* Filter Drawer Overlay */}
        {showFilterDrawer && (
          <div className="fixed inset-0 z-[100] flex justify-end">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={() => setShowFilterDrawer(false)} />
            <div className="relative w-80 bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h2 className="text-xl font-bold">Filters</h2>
                <button onClick={() => setShowFilterDrawer(false)} className="p-2 hover:bg-gray-100 rounded-full"><X size={20}/></button>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                <div className="space-y-4">
                  <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">Earnings Range</h3>
                  <div className="space-y-2">
                    {['any', 'high', 'low'].map(val => (
                      <button 
                        key={val}
                        onClick={() => toggleFilter('earnings', val)}
                        className={`w-full p-4 rounded-2xl border text-sm font-bold flex justify-between items-center transition-all ${activeFilters.earnings === val ? 'bg-green-50 border-[#22c55e] text-[#22c55e]' : 'border-gray-100 text-gray-500 hover:border-gray-200'}`}
                      >
                        {val === 'any' ? 'Show All' : val === 'high' ? 'High Paying (> ₹60)' : 'Standard (≤ ₹60)'}
                        {activeFilters.earnings === val && <Check size={16}/>}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">Delivery Time</h3>
                  <div className="space-y-2">
                    {['any', 'morning', 'afternoon', 'evening'].map(val => (
                      <button 
                        key={val}
                        onClick={() => toggleFilter('time', val)}
                        className={`w-full p-4 rounded-2xl border text-sm font-bold flex justify-between items-center transition-all ${activeFilters.time === val ? 'bg-green-50 border-[#22c55e] text-[#22c55e]' : 'border-gray-100 text-gray-500 hover:border-gray-200'}`}
                      >
                        {val.charAt(0).toUpperCase() + val.slice(1)}
                        {activeFilters.time === val && <Check size={16}/>}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-6 border-t border-gray-100 flex gap-4">
                <button 
                  onClick={() => setActiveFilters({distance: 'any', earnings: 'any', time: 'any'})}
                  className="flex-1 py-4 text-gray-500 font-bold text-sm hover:underline"
                >
                  Reset
                </button>
                <button 
                  onClick={() => setShowFilterDrawer(false)}
                  className="flex-1 bg-[#22c55e] text-white py-4 rounded-2xl font-bold text-sm shadow-lg active:scale-95 transition-transform"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default DeliveriesPage;
