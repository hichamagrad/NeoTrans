
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Truck,
    AlertTriangle,
    Map as MapIcon,
    TrendingUp,
    TrendingDown,
    Package,
    ArrowUpRight,
    Search,
    Filter
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar
} from 'recharts';
import MapComponent from '../components/MapComponent';

// Mock Data for Charts
const revenueData = [
    { name: 'Jan', value: 120 },
    { name: 'Fév', value: 145 },
    { name: 'Mar', value: 132 },
    { name: 'Avr', value: 170 },
    { name: 'Mai', value: 192 },
    { name: 'Jun', value: 181 },
];

const deliveryData = [
    { name: 'Lun', value: 45 },
    { name: 'Mar', value: 52 },
    { name: 'Mer', value: 38 },
    { name: 'Jeu', value: 61 },
    { name: 'Ven', value: 55 },
    { name: 'Sam', value: 42 },
    { name: 'Dim', value: 38 },
];

const AdminDashboard = () => {
    const [transports, setTransports] = useState<any[]>([]);

    // Assignment Modal State
    const [selectedTransport, setSelectedTransport] = useState<any>(null);
    const [assignData, setAssignData] = useState({ chauffeur_id: '', vehicule_id: '' });

    const fetchData = async () => {
        try {
            const tRes = await axios.get('/api/transports');
            setTransports(tRes.data);
        } catch (error) {
            console.error(error);
            // Fallback for demo if API fails/empty
            if (transports.length === 0) {
                // Mocking some data for UI verification if API is empty
                setTransports([
                    { _id: '1', code_suivi: 'TR-2024-001', depart: 'Paris', arrivee: 'Lyon', statut: 'en_cours', date_depart: new Date(), client_id: { nom: 'Jean Dupont' } },
                    { _id: '2', code_suivi: 'TR-2024-002', depart: 'Marseille', arrivee: 'Nice', statut: 'livre', date_depart: new Date(), client_id: { nom: 'Marie Martin' } },
                    { _id: '3', code_suivi: 'TR-2024-003', depart: 'Lille', arrivee: 'Strasbourg', statut: 'incident', date_depart: new Date(), client_id: { nom: 'Pierre Bernard' } },
                    { _id: '4', code_suivi: 'TR-2024-004', depart: 'Toulouse', arrivee: 'Bordeaux', statut: 'assigne', date_depart: new Date(), client_id: { nom: 'Sophie Dubois' } },
                    { _id: '5', code_suivi: 'TR-2024-005', depart: 'Nantes', arrivee: 'Rennes', statut: 'en_attente', date_depart: new Date(), client_id: { nom: 'Luc Robert' } },
                ]);
            }
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleAssign = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await axios.put(`/api/transports/${selectedTransport._id}/assign`, assignData);
            alert('Driver Assigned');
            setSelectedTransport(null);
            fetchData();
        } catch (error) {
            console.error(error);
            alert('Assignment Failed');
        }
    };

    // Derived stats
    const activeTransports = transports.filter(t => t.statut === 'en_cours').length;
    const deliveriesToday = 156; // Mock
    const incidents = transports.filter(t => t.statut === 'incident').length;
    const revenue = 189; // Mock k€

    // Mock tracking points
    const trackingPoints = transports
        .filter(t => t.statut === 'en_cours')
        .map(t => ({
            latitude: 33.5731 + (Math.random() * 0.5),
            longitude: -7.5898 + (Math.random() * 0.5),
            transport_id: t.code_suivi,
            vitesse: 60
        }));

    const StatCard = ({ title, value, subtext, icon: Icon, trend, color }: any) => (
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between h-full">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
                    <h3 className="text-3xl font-bold text-slate-100">{value}</h3>
                </div>
                <div className={`p-3 rounded-xl ${color}`}>
                    <Icon className="h-6 w-6 text-white" />
                </div>
            </div>
            <div className={`flex items-center text-sm font-medium ${trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                {trend === 'up' ? <TrendingUp className="h-4 w-4 mr-1" /> : <TrendingDown className="h-4 w-4 mr-1" />}
                {subtext}
            </div>
        </div>
    );

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'en_cours': return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
            case 'livre': return 'bg-green-500/10 text-green-400 border-green-500/20';
            case 'incident': return 'bg-red-500/10 text-red-400 border-red-500/20';
            case 'assigne': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
            default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
        }
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'en_cours': return 'En cours';
            case 'livre': return 'Livré';
            case 'incident': return 'Incident';
            case 'assigne': return 'Assigné';
            case 'en_attente': return 'En attente';
            default: return status;
        }
    };

    return (
        <div className="space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-100">Admin Dashboard</h1>
                    <p className="text-slate-500">Interface complète de gestion avec KPIs, carte GPS, tableaux</p>
                </div>
                <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-1">
                    {['Overview', 'Analytics', 'Reports'].map(tab => (
                        <button key={tab} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${tab === 'Overview' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}>
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Transports en cours"
                    value={activeTransports}
                    subtext="+8.5% vs last month"
                    icon={Truck}
                    trend="up"
                    color="bg-blue-600"
                />
                <StatCard
                    title="Livraisons du jour"
                    value={deliveriesToday}
                    subtext="+12.3% vs last month"
                    icon={Package}
                    trend="up"
                    color="bg-cyan-500"
                />
                <StatCard
                    title="Incidents"
                    value={incidents}
                    subtext="+25% vs last month"
                    icon={AlertTriangle}
                    trend="down"
                    color="bg-orange-500"
                />
                <StatCard
                    title="Revenus (mois)"
                    value={`€${revenue}K`}
                    subtext="+15.7% vs last month"
                    icon={TrendingUp}
                    trend="up"
                    color="bg-indigo-600"
                />
            </div>

            {/* Middle Section: Map & Attendance/Delivery Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[500px]">
                {/* Live Tracking Map */}
                <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold flex items-center gap-2">
                            <MapIcon className="h-5 w-5 text-blue-400" />
                            Live Tracking Map
                            <span className="bg-green-500/10 text-green-400 text-xs px-2 py-0.5 rounded-full border border-green-500/20">{activeTransports} Active</span>
                        </h2>
                        <button className="text-slate-400 hover:text-white text-sm flex items-center">
                            <ArrowUpRight className="h-4 w-4 mr-1" />
                            Expand
                        </button>
                    </div>
                    <div className="flex-1 rounded-xl overflow-hidden border border-slate-800 relative z-0">
                        <MapComponent tracks={trackingPoints} />
                    </div>
                </div>

                {/* Bar Chart: Livraisons par jour */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col">
                    <h2 className="text-lg font-bold mb-6">Livraisons par jour</h2>
                    <div className="flex-1 w-full min-h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={deliveryData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#f1f5f9' }}
                                    cursor={{ fill: '#1e293b' }}
                                />
                                <Bar dataKey="value" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Bottom Section: Transports Detail Table & Revenue Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
                {/* Recent Transports Table */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                    <div className="p-6 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h2 className="text-lg font-bold">Transports actifs</h2>
                            <p className="text-slate-500 text-sm">{transports.length} transports enregistrés</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="relative">
                                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                                <input
                                    type="text"
                                    placeholder="Chercher ID..."
                                    className="bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-blue-500"
                                />
                            </div>
                            <button className="p-2 border border-slate-800 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white">
                                <Filter className="h-4 w-4" />
                            </button>
                            <button className="text-blue-400 text-sm font-medium hover:text-blue-300">Voir tout</button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-950/50 text-slate-400 font-medium">
                                <tr>
                                    <th className="p-4">ID Transport</th>
                                    <th className="p-4">Départ</th>
                                    <th className="p-4">Arrivée</th>
                                    <th className="p-4">Client</th>
                                    <th className="p-4">Statut</th>
                                    <th className="p-4">ETA</th>
                                    <th className="p-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800">
                                {transports.map((t) => (
                                    <tr key={t._id} className="hover:bg-slate-800/50 transition-colors">
                                        <td className="p-4 font-mono text-slate-300">{t.code_suivi || '---'}</td>
                                        <td className="p-4 text-slate-200">{t.depart}</td>
                                        <td className="p-4 text-slate-200">{t.arrivee}</td>
                                        <td className="p-4 text-slate-400">{t.client_id?.nom || 'Client'}</td>
                                        <td className="p-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(t.statut)}`}>
                                                {getStatusLabel(t.statut)}
                                            </span>
                                        </td>
                                        <td className="p-4 text-slate-400">14:30</td>
                                        <td className="p-4 text-right">
                                            {t.statut === 'en_attente' ? (
                                                <button
                                                    onClick={() => setSelectedTransport(t)}
                                                    className="text-blue-400 hover:text-blue-300 font-medium"
                                                >
                                                    Assigner
                                                </button>
                                            ) : (
                                                <button className="text-slate-500 hover:text-slate-300">Détails</button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Revenue Line Chart */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                    <h2 className="text-lg font-bold mb-6">Revenus mensuels (k€)</h2>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueData}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#f1f5f9' }}
                                />
                                <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Assignment Modal Overlay */}
            {selectedTransport && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl w-full max-w-lg shadow-2xl relative">
                        <button
                            onClick={() => setSelectedTransport(null)}
                            className="absolute top-4 right-4 text-slate-500 hover:text-white"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>

                        <h2 className="text-2xl font-bold mb-2">Assigner Chauffeur</h2>
                        <p className="mb-6 text-slate-400">Pour le transport <span className="text-blue-400 font-mono">{selectedTransport.code_suivi}</span></p>

                        <form onSubmit={handleAssign} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1.5">ID Chauffeur</label>
                                <input
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                                    placeholder="Coller l'ObjectId du chauffeur"
                                    onChange={e => setAssignData({ ...assignData, chauffeur_id: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1.5">ID Véhicule</label>
                                <input
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                                    placeholder="Coller l'ObjectId du véhicule"
                                    onChange={e => setAssignData({ ...assignData, vehicule_id: e.target.value })}
                                />
                            </div>
                            <div className="flex justify-end gap-3 mt-8">
                                <button type="button" onClick={() => setSelectedTransport(null)} className="px-5 py-2.5 rounded-lg text-slate-300 hover:bg-slate-800 font-medium transition-colors">Annuler</button>
                                <button className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-500/20 transition-all">Confirmer</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
