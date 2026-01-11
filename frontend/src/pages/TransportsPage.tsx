import React, { useState, useEffect } from 'react';
import {
    Search,
    Filter,
    Plus,
    Calendar,
    MoreHorizontal
} from 'lucide-react';

import axios from 'axios';

const TransportsPage = () => {
    const [transports, setTransports] = useState<any[]>([]);
    const [filterStatus, setFilterStatus] = useState('all');

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [clients, setClients] = useState<any[]>([]);
    const [newTransport, setNewTransport] = useState({
        type_transport: 'standard',
        date_depart: '',
        date_arrivee_prevue: '',
        client_id: ''
    });

    const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
    const [selectedTransport, setSelectedTransport] = useState<any>(null);
    const [drivers, setDrivers] = useState<any[]>([]);
    const [vehicles, setVehicles] = useState<any[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [assignData, setAssignData] = useState({
        chauffeur_id: '',
        vehicule_id: ''
    });

    const filteredTransports = transports.filter(t => {
        const matchesStatus = filterStatus === 'all' || t.statut === filterStatus;
        const searchLower = searchTerm.toLowerCase();
        const matchesSearch =
            t.code_suivi.toLowerCase().includes(searchLower) ||
            (t.client && t.client.toLowerCase().includes(searchLower)) ||
            (t.client_id && typeof t.client_id === 'object' && t.client_id.nom.toLowerCase().includes(searchLower));
        return matchesStatus && matchesSearch;
    });

    useEffect(() => {
        const fetchTransports = async () => {
            try {
                const res = await axios.get('/api/transports');
                setTransports(res.data);
            } catch (error) {
                console.error('Error fetching transports:', error);
            }
        };
        fetchTransports();

        // Fetch clients for the dropdown (Mocking Auth context)
        const fetchClients = async () => {
            try {
                const res = await axios.get('/api/users?role=client');
                setClients(res.data);
                if (res.data.length > 0) {
                    setNewTransport(prev => ({ ...prev, client_id: res.data[0]._id }));
                }
            } catch (error) {
                console.error('Error fetching clients:', error);
            }
        };
        fetchClients();

        // Fetch drivers and vehicles
        const fetchResources = async () => {
            try {
                const [driversRes, vehiclesRes] = await Promise.all([
                    axios.get('/api/users?role=chauffeur'),
                    axios.get('/api/vehicles')
                ]);
                setDrivers(driversRes.data);
                setVehicles(vehiclesRes.data);
                if (driversRes.data.length > 0) setAssignData(prev => ({ ...prev, chauffeur_id: driversRes.data[0]._id }));
                if (vehiclesRes.data.length > 0) setAssignData(prev => ({ ...prev, vehicule_id: vehiclesRes.data[0]._id }));
            } catch (error) {
                console.error('Error fetching resources:', error);
            }
        };
        fetchResources();
    }, []);

    const handleCreateTransport = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            // We pass the selected client_id as the 'user-id' header to simulate that user creating it
            // In a real app, this comes from the auth token/session
            await axios.post('/api/transports', {
                type_transport: newTransport.type_transport,
                date_depart: newTransport.date_depart,
                date_arrivee_prevue: newTransport.date_arrivee_prevue
            }, {
                headers: { 'user-id': newTransport.client_id }
            });

            setIsModalOpen(false);
            // Refresh list
            const res = await axios.get('/api/transports');
            setTransports(res.data);
            // Reset form (keep client_id if available)
            setNewTransport(prev => ({
                ...prev,
                type_transport: 'standard',
                date_depart: '',
                date_arrivee_prevue: ''
            }));
        } catch (error) {
            console.error('Error creating transport:', error);
            alert('Erreur lors de la création du transport');
        }
    };

    const openAssignModal = (transport: any) => {
        setSelectedTransport(transport);
        setIsAssignModalOpen(true);
    };

    const handleAssignTransport = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedTransport) return;

        try {
            await axios.put(`/api/transports/${selectedTransport._id}/assign`, {
                chauffeur_id: assignData.chauffeur_id,
                vehicule_id: assignData.vehicule_id
            });

            setIsAssignModalOpen(false);
            const res = await axios.get('/api/transports');
            setTransports(res.data);
            setSelectedTransport(null);
        } catch (error) {
            console.error('Error assigning transport:', error);
            alert("Erreur lors de l'assignation");
        }
    };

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
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-100">Expéditions</h1>
                    <p className="text-slate-500">Gérez l'ensemble de vos transports et suivez leur statut</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                    <Plus className="h-4 w-4" />
                    Créer un transport
                </button>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                {/* Toolbar */}
                <div className="p-4 border-b border-slate-800 flex flex-col sm:flex-row gap-4 justify-between items-center">
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                        {['all', 'en_cours', 'livre', 'en_attente'].map(status => (
                            <button
                                key={status}
                                onClick={() => setFilterStatus(status)}
                                className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${filterStatus === status ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-300'}`}
                            >
                                {status === 'all' ? 'Tous' : getStatusLabel(status)}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                        <div className="relative flex-1 sm:w-64">
                            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                            <input
                                type="text"
                                placeholder="Rechercher un transport..."
                                className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-blue-500"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <button className="p-2 border border-slate-800 rounded-lg hover:bg-slate-800 text-slate-400">
                            <Filter className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-950/50 text-slate-400 font-medium">
                            <tr>
                                <th className="p-4 cursor-pointer hover:text-slate-300">ID Tracking</th>
                                <th className="p-4 cursor-pointer hover:text-slate-300">Client</th>
                                <th className="p-4">Trajet</th>
                                <th className="p-4">Date Départ</th>
                                <th className="p-4">Statut</th>
                                <th className="p-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {filteredTransports.map(t => (
                                <tr key={t._id} className="hover:bg-slate-800/50 transition-colors">
                                    <td className="p-4 font-mono text-blue-400 font-medium">{t.code_suivi}</td>
                                    <td className="p-4 text-slate-300 font-medium">
                                        {typeof t.client_id === 'object' ? t.client_id?.nom : t.client}
                                    </td>
                                    <td className="p-4 text-slate-400">
                                        <div className="flex items-center gap-2">
                                            <span className="text-slate-200">{t.depart || '---'}</span>
                                            <span className="text-slate-600">→</span>
                                            <span className="text-slate-200">{t.arrivee || '---'}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-slate-400 flex items-center gap-2">
                                        <Calendar className="h-3.5 w-3.5" />
                                        {t.date_depart ? new Date(t.date_depart).toLocaleDateString() : '--/--'}
                                    </td>
                                    <td className="p-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(t.statut)}`}>
                                            {getStatusLabel(t.statut)}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right flex justify-end gap-2">
                                        {t.statut === 'en_attente' && (
                                            <button
                                                onClick={() => openAssignModal(t)}
                                                className="px-3 py-1 bg-blue-600/10 border border-blue-600/30 text-blue-400 rounded-lg text-xs hover:bg-blue-600/20 transition-colors"
                                            >
                                                Assigner
                                            </button>
                                        )}
                                        <button className="p-1 hover:bg-slate-800 rounded text-slate-500 hover:text-white transition-colors">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination (Mock) */}
                <div className="p-4 border-t border-slate-800 flex items-center justify-between text-sm text-slate-500">
                    <span>Affichage 1-5 sur 12</span>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border border-slate-800 rounded hover:bg-slate-800 hover:text-slate-300 disabled:opacity-50">Précédent</button>
                        <button className="px-3 py-1 border border-slate-800 rounded hover:bg-slate-800 hover:text-slate-300">Suivant</button>
                    </div>
                </div>
            </div>

            {/* Create Transport Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-white">Nouveau Transport</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-white">✕</button>
                        </div>

                        <form onSubmit={handleCreateTransport} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Client (Expéditeur)</label>
                                <select
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-200 focus:border-blue-500 outline-none"
                                    value={newTransport.client_id}
                                    onChange={(e) => setNewTransport({ ...newTransport, client_id: e.target.value })}
                                    required
                                >
                                    <option value="" disabled>Sélectionner un client</option>
                                    {clients.map(c => (
                                        <option key={c._id} value={c._id}>{c.nom} ({c.email})</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Type de Transport</label>
                                <select
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-200 focus:border-blue-500 outline-none"
                                    value={newTransport.type_transport}
                                    onChange={(e) => setNewTransport({ ...newTransport, type_transport: e.target.value })}
                                >
                                    <option value="standard">Standard</option>
                                    <option value="express">Express</option>
                                    <option value="fragile">Fragile</option>
                                    <option value="frigorifique">Frigorifique</option>
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Date Départ</label>
                                    <input
                                        type="date"
                                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-200 focus:border-blue-500 outline-none"
                                        value={newTransport.date_depart}
                                        onChange={(e) => setNewTransport({ ...newTransport, date_depart: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Arrivée Prévue</label>
                                    <input
                                        type="date"
                                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-200 focus:border-blue-500 outline-none"
                                        value={newTransport.date_arrivee_prevue}
                                        onChange={(e) => setNewTransport({ ...newTransport, date_arrivee_prevue: e.target.value })}
                                    />

                                </div>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 px-4 py-2 border border-slate-800 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors"
                                >
                                    Annuler
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-2 bg-blue-600 rounded-lg text-white font-medium hover:bg-blue-700 transition-colors"
                                >
                                    Créer
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Assign Driver Modal */}
            {isAssignModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-white">Assigner un Chauffeur</h2>
                            <button onClick={() => setIsAssignModalOpen(false)} className="text-slate-500 hover:text-white">✕</button>
                        </div>

                        <div className="mb-4 p-3 bg-slate-800/50 rounded-lg">
                            <div className="text-sm text-slate-400">Transport ID</div>
                            <div className="text-blue-400 font-mono font-bold">{selectedTransport?.code_suivi}</div>
                        </div>

                        <form onSubmit={handleAssignTransport} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Chauffeur</label>
                                <select
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-200 focus:border-blue-500 outline-none"
                                    value={assignData.chauffeur_id}
                                    onChange={(e) => setAssignData({ ...assignData, chauffeur_id: e.target.value })}
                                    required
                                >
                                    <option value="" disabled>Sélectionner un chauffeur</option>
                                    {drivers.map(d => (
                                        <option key={d._id} value={d._id}>{d.nom}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Véhicule</label>
                                <select
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-200 focus:border-blue-500 outline-none"
                                    value={assignData.vehicule_id}
                                    onChange={(e) => setAssignData({ ...assignData, vehicule_id: e.target.value })}
                                    required
                                >
                                    <option value="" disabled>Sélectionner un véhicule</option>
                                    {vehicles.map(v => (
                                        <option key={v._id} value={v._id}>{v.marque} {v.modele} ({v.immatriculation})</option>
                                    ))}
                                </select>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsAssignModalOpen(false)}
                                    className="flex-1 px-4 py-2 border border-slate-800 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors"
                                >
                                    Annuler
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-2 bg-blue-600 rounded-lg text-white font-medium hover:bg-blue-700 transition-colors"
                                >
                                    Assigner
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TransportsPage;
