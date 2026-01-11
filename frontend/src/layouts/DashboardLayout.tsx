import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
    LayoutDashboard,
    Map as MapIcon,
    Truck,
    Users,
    Settings,
    LogOut,
    Search,
    Bell,
    Package,
    PieChart,
    Menu,
    X,
    CreditCard,
    Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const DashboardLayout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // Notification State
    const [notifications, setNotifications] = useState<any[]>([]);
    const [showNotifications, setShowNotifications] = useState(false);
    const [unreadCount, setUnreadCount] = useState(0);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) navigate('/login');

        // Initial Fetch
        fetchNotifications();

        // Poll every 30 seconds for "Real-time" simulation
        const interval = setInterval(fetchNotifications, 30000);
        return () => clearInterval(interval);
    }, [navigate]);

    const fetchNotifications = async () => {
        try {
            const user = JSON.parse(localStorage.getItem('user') || '{}');
            if (!user.id) return;
            const res = await axios.get(`/api/notifications?user_id=${user.id}`);
            setNotifications(res.data);
            setUnreadCount(res.data.filter((n: any) => !n.read).length);
        } catch (error) {
            console.error('Failed to fetch notifications', error);
        }
    };

    const handleMarkAsRead = async (id: string) => {
        try {
            await axios.put(`/api/notifications/${id}/read`);
            // Optimistic update
            setNotifications(notifications.map(n => n._id === id ? { ...n, read: true } : n));
            setUnreadCount(prev => Math.max(0, prev - 1));
        } catch (error) {
            console.error(error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const menuItems = [
        { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
        { label: 'Expéditions', icon: Package, path: '/dashboard/transports' },
        { label: 'Flotte', icon: Truck, path: '/dashboard/fleet' },
        { label: 'GPS Live', icon: MapIcon, path: '/dashboard/tracking' },
        { label: 'Analytics', icon: PieChart, path: '/dashboard/analytics' },
        { label: 'Chauffeurs', icon: Users, path: '/dashboard/drivers' },
        { label: 'Facturation', icon: CreditCard, path: '/dashboard/invoices' },
        { label: 'Paramètres', icon: Settings, path: '/dashboard/settings' },
    ];

    return (
        <div className="flex h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden">
            {/* Sidebar */}
            <AnimatePresence mode='wait'>
                {isSidebarOpen && (
                    <motion.aside
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: 280, opacity: 1 }}
                        exit={{ width: 0, opacity: 0 }}
                        className="bg-slate-900 border-r border-slate-800 flex-shrink-0 relative hidden md:flex flex-col z-20"
                    >
                        <div className="p-6 flex items-center gap-3">
                            <div className="bg-blue-600 p-2 rounded-lg">
                                <Truck className="h-6 w-6 text-white" />
                            </div>
                            <h2 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">NeoTrans</h2>
                        </div>

                        <div className="flex-1 overflow-y-auto py-4">
                            <nav className="space-y-1 px-2">
                                {menuItems.map((item) => (
                                    <Link
                                        key={item.path}
                                        to={item.path}
                                        onClick={() => setIsSidebarOpen(false)}
                                        className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all ${location.pathname === item.path
                                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                                            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                            }`}
                                    >
                                        <item.icon className="h-5 w-5" />
                                        {item.label}
                                    </Link>
                                ))}
                            </nav>
                        </div>

                        <div className="mt-auto p-4 border-t border-slate-800">
                            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-400/10 transition-colors">
                                <LogOut className="h-5 w-5" />
                                Déconnexion
                            </button>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 bg-slate-950">
                {/* Topbar */}
                <header className="h-16 px-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/80 backdrop-blur-sm z-10 relative">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                        >
                            {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                        {/* Search Bar - Hidden on small screens */}
                        <div className="hidden md:flex items-center relative">
                            <Search className="absolute left-3 h-4 w-4 text-slate-500" />
                            <input
                                type="text"
                                placeholder="Rechercher transports, chauffeurs..."
                                className="bg-slate-900 border border-slate-800 text-sm rounded-full pl-10 pr-4 py-2 w-64 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all text-slate-200 placeholder:text-slate-600"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Notification Dropdown Container */}
                        <div className="relative">
                            <button
                                onClick={() => setShowNotifications(!showNotifications)}
                                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors relative"
                            >
                                <Bell className="h-5 w-5" />
                                {unreadCount > 0 && (
                                    <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full ring-2 ring-slate-950"></span>
                                )}
                            </button>

                            {/* Dropdown Panel */}
                            <AnimatePresence>
                                {showNotifications && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-xl shadow-xl overflow-hidden z-50"
                                    >
                                        <div className="p-4 border-b border-slate-800 flex justify-between items-center">
                                            <h3 className="font-bold text-white">Notifications</h3>
                                            <span className="text-xs text-slate-500">{unreadCount} non lues</span>
                                        </div>
                                        <div className="max-h-80 overflow-y-auto">
                                            {notifications.length === 0 ? (
                                                <div className="p-6 text-center text-slate-500 text-sm">
                                                    Aucune notification
                                                </div>
                                            ) : (
                                                notifications.map((notif) => (
                                                    <div
                                                        key={notif._id}
                                                        className={`p-4 border-b border-slate-800 last:border-0 hover:bg-slate-800/50 transition-colors ${!notif.read ? 'bg-blue-900/10' : ''}`}
                                                    >
                                                        <div className="flex justify-between items-start gap-2">
                                                            <p className={`text-sm ${!notif.read ? 'text-white' : 'text-slate-400'}`}>
                                                                {notif.message}
                                                            </p>
                                                            {!notif.read && (
                                                                <button
                                                                    onClick={() => handleMarkAsRead(notif._id)}
                                                                    className="text-blue-500 hover:text-blue-400"
                                                                    title="Marquer comme lu"
                                                                >
                                                                    <Check className="w-3 h-3" />
                                                                </button>
                                                            )}
                                                        </div>
                                                        <span className="text-xs text-slate-600 mt-1 block">
                                                            {new Date(notif.date).toLocaleTimeString()}
                                                        </span>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-xs font-bold ring-2 ring-slate-800">
                            AD
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-auto p-6 md:p-8 custom-scrollbar">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
