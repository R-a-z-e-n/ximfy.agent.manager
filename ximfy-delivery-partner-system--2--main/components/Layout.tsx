
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Truck, 
  User, 
  IndianRupee, 
  Menu,
  X,
  LogOut,
  Bell,
  UserCircle,
  CheckCircle,
  Clock,
  Trash2
} from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { XimfyLogo } from './Brand';
import { COLORS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New Delivery Assigned', time: '5m ago', type: 'delivery', read: false },
    { id: 2, title: 'Payment Disbursed', time: '2h ago', type: 'payment', read: false },
    { id: 3, title: 'Identity Verified Successfully', time: '1d ago', type: 'system', read: true },
  ]);
  const [viewingAll, setViewingAll] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { label: 'Deliveries', icon: Truck, path: '/deliveries' },
    { label: 'Earnings', icon: IndianRupee, path: '/earnings' },
    { label: 'Profile', icon: User, path: '/profile' },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const handleClearNotifications = () => {
    setNotifications([]);
    setShowNotifications(false);
    setViewingAll(false);
  };

  const handleLogout = () => {
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F5]">
      <header className="bg-[#14532d] text-white h-16 px-4 md:px-8 flex justify-between items-center fixed top-0 left-0 right-0 z-50 shadow-lg border-b border-white/10">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="md:hidden hover:bg-white/10 p-2 rounded-lg transition-colors"
          >
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <Link to="/dashboard" className="flex items-center">
            <XimfyLogo color="white" size="md" className="hover:opacity-80 transition-opacity" />
          </Link>
        </div>

        <div className="flex items-center gap-2 md:gap-4 relative">
          <button 
            onClick={() => { setShowNotifications(!showNotifications); setViewingAll(false); }}
            className={`p-2 hover:bg-white/10 rounded-full transition-colors relative ${showNotifications ? 'bg-white/10' : ''}`}
          >
            <Bell size={20} className="text-white/80" />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-[#14532d]"></span>
            )}
          </button>

          {showNotifications && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
              <div className={`absolute top-12 right-0 ${viewingAll ? 'w-96' : 'w-80'} bg-white rounded-2xl shadow-2xl z-50 py-4 text-gray-800 border border-gray-100 animate-in fade-in zoom-in-95 duration-200 overflow-hidden`}>
                <div className="px-6 pb-2 border-b border-gray-100 flex justify-between items-center">
                  <h3 className="font-bold text-sm">{viewingAll ? 'All Notifications' : 'Notifications'}</h3>
                  <div className="flex gap-3">
                    <button onClick={handleMarkAllRead} className="text-[10px] text-[#22c55e] font-black uppercase tracking-widest hover:underline">Mark all read</button>
                    {viewingAll && (
                      <button onClick={handleClearNotifications} className="text-[10px] text-red-500 font-black uppercase tracking-widest hover:underline flex items-center gap-1">
                        <Trash2 size={10} /> Clear
                      </button>
                    )}
                  </div>
                </div>
                <div className={`${viewingAll ? 'max-h-[500px]' : 'max-h-96'} overflow-y-auto`}>
                  {notifications.length > 0 ? (
                    notifications.map(notif => (
                      <div key={notif.id} className={`px-6 py-4 border-b border-gray-50 hover:bg-gray-50 cursor-pointer flex gap-3 transition-colors ${!notif.read ? 'bg-green-50/30' : ''}`}>
                        <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${!notif.read ? 'bg-[#22c55e]' : 'bg-transparent'}`} />
                        <div>
                          <p className="text-sm font-semibold">{notif.title}</p>
                          <p className="text-[10px] text-gray-400 flex items-center gap-1 mt-1">
                            <Clock size={10} /> {notif.time}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-10 text-center text-gray-400">
                      <Bell size={32} className="mx-auto mb-2 opacity-20" />
                      <p className="text-xs font-medium">No notifications yet</p>
                    </div>
                  )}
                </div>
                {!viewingAll && notifications.length > 0 && (
                  <div className="px-6 pt-4 text-center">
                    <button 
                      onClick={() => setViewingAll(true)}
                      className="text-sm text-[#22c55e] font-bold hover:underline w-full"
                    >
                      View All Activity
                    </button>
                  </div>
                )}
              </div>
            </>
          )}

          <div className="h-8 w-[1px] bg-white/10 mx-2 hidden md:block"></div>
          <Link to="/profile" className="flex items-center gap-3 pl-2 pr-1 py-1 hover:bg-white/10 rounded-full transition-colors cursor-pointer">
            <div className="hidden md:block text-right">
              <p className="text-xs font-bold leading-none">Rajesh P.</p>
              <p className="text-[10px] text-white/60">Partner #5922</p>
            </div>
            <div className="w-8 h-8 bg-[#22c55e] rounded-full flex items-center justify-center border border-white/20 overflow-hidden">
               <UserCircle size={24} className="text-white" />
            </div>
          </Link>
        </div>
      </header>

      <div className="flex flex-1 pt-16">
        <aside className={`
          fixed inset-y-0 left-0 z-40 w-64 bg-[#14532d] text-white transform transition-transform duration-300 ease-in-out mt-16
          md:sticky md:top-16 md:h-[calc(100vh-64px)] md:translate-x-0
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          border-r border-white/10
        `}>
          <nav className="mt-8 px-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                  ${isActive(item.path) 
                    ? 'bg-[#22c55e] text-white shadow-lg shadow-black/20' 
                    : 'hover:bg-white/10 text-white/70 hover:text-white'}
                `}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="absolute bottom-8 left-0 w-full px-4">
            <button 
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-4 py-3 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-all border border-transparent hover:border-white/10"
            >
              <LogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto pb-20 md:pb-8">
          <div className="max-w-7xl mx-auto p-4 md:p-8">
            {children}
          </div>
        </main>
      </div>

      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 flex justify-around items-center py-2 z-50">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center gap-1 ${isActive(item.path) ? 'text-[#22c55e]' : 'text-gray-400'}`}
          >
            <item.icon size={20} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-30 md:hidden transition-opacity duration-300" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default Layout;
