import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Truck, Navigation, CheckCircle, AlertTriangle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const DriverDashboard = () => {
    const [missions, setMissions] = useState<any[]>([]);
    const [showIncidentModal, setShowIncidentModal] = useState(false);
    const [selectedTransportId, setSelectedTransportId] = useState<string | null>(null);
    const [incidentData, setIncidentData] = useState({ type: 'panne', description: '' });

    const fetchMissions = async () => {
        try {
            const user = JSON.parse(localStorage.getItem('user') || '{}');
            const res = await axios.get(`/api/transports?chauffeur_id=${user.id}`);
            // Filter out delivered missions or keep them separate in real app
            setMissions(res.data.filter((m: any) => m.statut !== 'livre'));
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchMissions();
    }, []);

    const updateStatus = async (transportId: string, status: string) => {
        try {
            await axios.put(`/api/transports/${transportId}/status`, { statut: status });
            fetchMissions(); // Refresh list
            alert(`Mission status updated to: ${status}`);
        } catch (error) {
            console.error(error);
            alert('Failed to update status');
        }
    };

    const sendPosition = async (transportId: string) => {
        // Simulate GPS
        try {
            await axios.post('/api/tracking', {
                transport_id: transportId,
                latitude: 33.5731 + (Math.random() * 0.1),
                longitude: -7.5898 + (Math.random() * 0.1),
                vitesse: Math.floor(Math.random() * 80)
            });
            alert('GPS Position Sent');
        } catch (error) {
            console.error(error);
        }
    };

    const handleIncidentSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const user = JSON.parse(localStorage.getItem('user') || '{}');
            await axios.post('/api/incidents', {
                transport_id: selectedTransportId,
                type: incidentData.type,
                description: incidentData.description
            }, {
                headers: { 'user-id': user.id }
            });
            setShowIncidentModal(false);
            setIncidentData({ type: 'panne', description: '' });
            alert('Incident Reported Successfully');
            fetchMissions();
        } catch (error) {
            console.error(error);
            alert('Failed to report incident');
        }
    };

    return (
        <div className="space-y-8 relative">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Driver Missions</h1>
                <div className="bg-blue-900/20 px-4 py-2 rounded-lg border border-blue-500/30">
                    <span className="text-blue-400 text-sm">Active Chauffeur Mode</span>
                </div>
            </div>

            <div className="grid gap-6">
                {missions.length === 0 ? (
                    <div className="p-10 text-center text-text-muted glass-panel rounded-xl">
                        No active missions assigned.
                    </div>
                ) : (
                    missions.map(m => (
                        <div key={m._id} className="glass-panel p-6 rounded-xl border border-l-4 border-l-primary flex flex-col md:flex-row justify-between gap-4">
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <Truck className="text-primary" />
                                    <span className="font-bold text-lg">{m.code_suivi}</span>
                                </div>
                                <p className="text-text-muted">Status: <span className={`font-bold ${m.statut === 'incident' ? 'text-red-500' : 'text-white'}`}>{m.statut.toUpperCase()}</span></p>
                                <p className="text-text-muted">Type: {m.type_transport}</p>
                                <p className="text-text-muted text-sm mt-2">Route: {m.itineraire_id || 'Standard Route (Casablanca - Tanger)'}</p>
                            </div>

                            <div className="flex flex-col gap-2 min-w-[200px]">
                                {m.statut === 'assigne' && (
                                    <button
                                        onClick={() => updateStatus(m._id, 'en_cours')}
                                        className="btn-primary flex items-center gap-2 justify-center"
                                    >
                                        <Navigation className="w-4 h-4" /> Start Mission
                                    </button>
                                )}

                                {m.statut === 'en_cours' && (
                                    <>
                                        <button
                                            onClick={() => sendPosition(m._id)}
                                            className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded hover:bg-blue-500/30 flex items-center gap-2 justify-center transition-colors"
                                        >
                                            <Navigation className="w-4 h-4" /> Send GPS Ping
                                        </button>
                                        <button
                                            onClick={() => { setSelectedTransportId(m._id); setShowIncidentModal(true); }}
                                            className="px-4 py-2 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 flex items-center gap-2 justify-center transition-colors"
                                        >
                                            <AlertTriangle className="w-4 h-4" /> Report Incident
                                        </button>
                                        <button
                                            onClick={() => updateStatus(m._id, 'livre')}
                                            className="px-4 py-2 bg-green-500/20 text-green-400 rounded hover:bg-green-500/30 flex items-center gap-2 justify-center transition-colors"
                                        >
                                            <CheckCircle className="w-4 h-4" /> Complete Delivery
                                        </button>
                                    </>
                                )}

                                {m.statut === 'incident' && (
                                    <div className="p-3 bg-red-500/10 border border-red-500/20 rounded text-center text-red-400 text-sm">
                                        <AlertTriangle className="w-4 h-4 mx-auto mb-1" />
                                        Incident Reported. Contact Support.
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Incident Modal */}
            <AnimatePresence>
                {showIncidentModal && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
                            className="bg-slate-900 border border-slate-700 rounded-xl p-6 w-full max-w-md shadow-2xl relative"
                        >
                            <button
                                onClick={() => setShowIncidentModal(false)}
                                className="absolute top-4 right-4 text-slate-400 hover:text-white"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-red-500">
                                <AlertTriangle className="w-6 h-6" /> Report Incident
                            </h2>

                            <form onSubmit={handleIncidentSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Incident Type</label>
                                    <select
                                        value={incidentData.type}
                                        onChange={(e) => setIncidentData({ ...incidentData, type: e.target.value })}
                                        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-red-500 focus:outline-none"
                                    >
                                        <option value="panne">Vehicle Breakdown (Panne)</option>
                                        <option value="accident">Accident</option>
                                        <option value="retard">Traffic / Delay</option>
                                        <option value="autre">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Description</label>
                                    <textarea
                                        value={incidentData.description}
                                        onChange={(e) => setIncidentData({ ...incidentData, description: e.target.value })}
                                        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-red-500 focus:outline-none min-h-[100px]"
                                        placeholder="Describe what happened..."
                                        required
                                    />
                                </div>

                                <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors">
                                    Submit Incident Report
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default DriverDashboard;
