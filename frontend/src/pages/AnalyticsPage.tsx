
import React, { useState } from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import {
    Calendar,
    Download,
    TrendingUp,
    DollarSign,
    Clock,
    Activity
} from 'lucide-react';

// Mock Data
const incomeData = [
    { name: 'Jan', income: 4000, expense: 2400 },
    { name: 'Feb', income: 3000, expense: 1398 },
    { name: 'Mar', income: 2000, expense: 9800 },
    { name: 'Apr', income: 2780, expense: 3908 },
    { name: 'May', income: 1890, expense: 4800 },
    { name: 'Jun', income: 2390, expense: 3800 },
    { name: 'Jul', income: 3490, expense: 4300 },
];

const statusData = [
    { name: 'Livré', value: 540, color: '#10b981' },
    { name: 'En cours', value: 320, color: '#3b82f6' },
    { name: 'Incident', value: 50, color: '#ef4444' },
    { name: 'Retard', value: 80, color: '#f59e0b' },
];

const performanceData = [
    { name: 'Jean D.', rating: 98, deliveries: 156 },
    { name: 'Marie M.', rating: 92, deliveries: 142 },
    { name: 'Pierre L.', rating: 96, deliveries: 134 },
    { name: 'Sophie B.', rating: 99, deliveries: 128 },
    { name: 'Luc M.', rating: 95, deliveries: 110 },
];

const AnalyticsPage = () => {
    const [dateRange, setDateRange] = useState('This Month');

    const KPI = ({ title, value, icon: Icon, change, positive }: any) => (
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
                    <h3 className="text-3xl font-bold text-white">{value}</h3>
                </div>
                <div className="p-3 bg-slate-800 rounded-xl">
                    <Icon className="h-6 w-6 text-slate-300" />
                </div>
            </div>
            <div className={`flex items-center text-sm font-medium ${positive ? 'text-green-400' : 'text-red-400'}`}>
                {positive ? '↑' : '↓'} {change} <span className="text-slate-500 font-normal ml-1">vs prev. period</span>
            </div>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-100">Analytics & Rapports</h1>
                    <p className="text-slate-500">Analysez les performances détaillées de votre activité logistique</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 bg-slate-900 border border-slate-800 text-slate-300 px-4 py-2 rounded-lg font-medium hover:bg-slate-800 transition-colors">
                        <Calendar className="h-4 w-4" />
                        {dateRange}
                    </button>
                    <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                        <Download className="h-4 w-4" />
                        Exporter
                    </button>
                </div>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPI title="Revenu Total" value="€124.5k" icon={DollarSign} change="12.5%" positive={true} />
                <KPI title="Taux de Livraison" value="98.2%" icon={Activity} change="2.1%" positive={true} />
                <KPI title="Temps Moyen" value="3.2j" icon={Clock} change="4.5%" positive={false} />
                <KPI title="Croissance" value="+18%" icon={TrendingUp} change="5.3%" positive={true} />
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                    <h3 className="font-bold text-white mb-6">Revenus vs Coûts</h3>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={incomeData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                <XAxis dataKey="name" stroke="#64748b" />
                                <YAxis stroke="#64748b" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#f1f5f9' }}
                                    cursor={{ fill: '#1e293b' }}
                                />
                                <Bar dataKey="income" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Revenus" />
                                <Bar dataKey="expense" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Dépenses" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                    <h3 className="font-bold text-white mb-6">Distribution des Statuts</h3>
                    <div className="h-80 w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={statusData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {statusData.map((entry, index) => (
                                        <Cell key={`cell - ${index} `} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#f1f5f9' }} />
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Legend */}
                        <div className="absolute inset-0 pointer-events-none flex items-center justify-center flex-col">
                            <span className="text-3xl font-bold text-white">990</span>
                            <span className="text-xs text-slate-500 uppercase">Total</span>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2 justify-center mt-4">
                        {statusData.map((entry) => (
                            <div key={entry.name} className="flex items-center gap-1.5 text-xs text-slate-400">
                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                                {entry.name}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Charts Row 2 - Driver Performance */}
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                <h3 className="font-bold text-white mb-6">Performance par Chauffeur (Top 5)</h3>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                    {performanceData.map((d, i) => (
                        <div key={i} className="flex flex-col items-center p-4 bg-slate-950/50 rounded-xl border border-slate-800/50">
                            <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold mb-3">
                                {d.name.substring(0, 2)}
                            </div>
                            <h4 className="font-medium text-slate-200">{d.name}</h4>
                            <div className="text-sm text-slate-500 mt-1">{d.deliveries} livraisons</div>
                            <div className="mt-3 w-full">
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-slate-400">Score</span>
                                    <span className="text-green-400 font-bold">{d.rating}%</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-green-500 rounded-full" style={{ width: `${d.rating}% ` }} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AnalyticsPage;
