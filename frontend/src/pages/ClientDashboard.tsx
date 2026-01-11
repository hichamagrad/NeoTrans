import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Package, MapPin, Calendar, Truck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ClientDashboard = () => {
    const navigate = useNavigate();
    const [transports, setTransports] = useState<any[]>([]);

    // Form State
    const [formData, setFormData] = useState({
        type_transport: 'Standard',
        date_depart: '',
        date_arrivee_prevue: '',
        colis_desc: '',
        colis_poids: 0
    });

    const fetchTransports = async () => {
        try {
            const user = JSON.parse(localStorage.getItem('user') || '{}');
            const res = await axios.get(`/api/transports?client_id=${user.id}`);
            setTransports(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchTransports();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const user = JSON.parse(localStorage.getItem('user') || '{}');
            await axios.post('/api/transports', {
                type_transport: formData.type_transport,
                date_depart: formData.date_depart,
                date_arrivee_prevue: formData.date_arrivee_prevue,
                colis_details: {
                    description: formData.colis_desc,
                    poids: formData.colis_poids,
                    // Mocking other fields for simplicity
                    code_suivi: 'TMP-' + Date.now(),
                    volume: 1,
                    valeur: 100
                }
            }, {
                headers: { 'user-id': user.id } // Temporary Auth Header
            });
            fetchTransports();
            alert('Transport Requested!');
        } catch (error) {
            console.error(error);
            alert('Failed to request transport');
        }
    };

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Client Dashboard</h1>

            {/* Request Form */}
            <div className="glass-panel p-6 rounded-xl">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Package className="text-primary" /> Request Transport
                </h2>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                        type="date"
                        className="bg-surface border border-white/10 rounded-lg p-3 w-full"
                        onChange={e => setFormData({ ...formData, date_depart: e.target.value })}
                        required
                    />
                    <input
                        type="date"
                        className="bg-surface border border-white/10 rounded-lg p-3 w-full"
                        onChange={e => setFormData({ ...formData, date_arrivee_prevue: e.target.value })}
                        required
                    />
                    <input
                        placeholder="Description (e.g. Electronics)"
                        className="bg-surface border border-white/10 rounded-lg p-3 w-full"
                        onChange={e => setFormData({ ...formData, colis_desc: e.target.value })}
                    />
                    <input
                        type="number"
                        placeholder="Weight (kg)"
                        className="bg-surface border border-white/10 rounded-lg p-3 w-full"
                        onChange={e => setFormData({ ...formData, colis_poids: Number(e.target.value) })}
                    />
                    <button className="btn-primary md:col-span-2 py-3 mt-2">Submit Request</button>
                </form>
            </div>

            {/* List */}
            <div className="glass-panel p-6 rounded-xl">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Truck className="text-secondary" /> My Transports
                </h2>
                <div className="space-y-4">
                    {transports.map((t) => (
                        <div key={t._id} className="p-4 bg-surface rounded-lg border border-white/5 flex justify-between items-center">
                            <div>
                                <p className="font-bold text-lg">{t.code_suivi}</p>
                                <p className="text-sm text-text-muted">{t.type_transport}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold 
                                ${t.statut === 'en_cours' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'}`}>
                                {t.statut.toUpperCase()}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ClientDashboard;
