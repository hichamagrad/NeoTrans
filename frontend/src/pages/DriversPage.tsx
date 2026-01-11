import React, { useState, useEffect } from 'react';
import {
    Search,
    Filter,
    Plus,
    Phone,
    Mail,
    Star,
    Award,
    MapPin
} from 'lucide-react';

import axios from 'axios';

interface Driver {
    id: string;
    name: string;
    email: string;
    phone: string;
    rating: string;
    deliveries: number;
    status: string;
    location: string;
    certifications: string[];
}

const DriversPage = () => {
    const [drivers, setDrivers] = useState<Driver[]>([]);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [newDriver, setNewDriver] = useState({
        nom: '',
        email: '',
        telephone: '',
        adresse: '',
        mot_de_passe: ''
    });
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    const filteredDrivers = drivers.filter(driver => {
        const matchesSearch =
            driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            driver.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'all' || driver.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    useEffect(() => {
        const fetchDrivers = async () => {
            try {
                const res = await axios.get('/api/users?role=chauffeur');
                // Map API data to UI format
                const mapped = res.data.map((d: any) => ({
                    id: d._id,
                    name: d.nom,
                    email: d.email,
                    phone: d.telephone || '---',
                    rating: (Math.random() * 1 + 4).toFixed(1), // Mock 4.0-5.0
                    deliveries: Math.floor(Math.random() * 500) + 100, // Mock
                    status: 'available', // Default
                    location: d.adresse || '---',
                    certifications: ['Permis C'] // Mock
                }));
                setDrivers(mapped);
            } catch (error) {
                console.error('Error fetching drivers:', error);
            }
        };
        fetchDrivers();
    }, []);

    const handleAddDriver = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await axios.post('/api/users', {
                ...newDriver,
                role: 'chauffeur'
            });

            setIsAddModalOpen(false);
            // Re-fetch drivers
            const res = await axios.get('/api/users?role=chauffeur');
            const mapped = res.data.map((d: any) => ({
                id: d._id,
                name: d.nom,
                email: d.email,
                phone: d.telephone || '---',
                rating: (Math.random() * 1 + 4).toFixed(1),
                deliveries: Math.floor(Math.random() * 500) + 100,
                status: 'available',
                location: d.adresse || '---',
                certifications: ['Permis C']
            }));
            setDrivers(mapped);

            // Reset form
            setNewDriver({
                nom: '',
                email: '',
                telephone: '',
                adresse: '',
                mot_de_passe: ''
            });
        } catch (error) {
            console.error('Error creating driver:', error);
            alert("Erreur lors de la création du chauffeur");
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'available': return <span className="bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-0.5 rounded text-xs font-medium">Disponible</span>;
            case 'on_mission': return <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded text-xs font-medium">En Mission</span>;
            case 'off': return <span className="bg-slate-500/10 text-slate-400 border border-slate-500/20 px-2 py-0.5 rounded text-xs font-medium">Repos</span>;
            default: return null;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-100">Chauffeurs & Équipes</h1>
                    <p className="text-slate-500">Gérez vos chauffeurs, consultez leurs performances et disponibilités</p>
                </div>
                <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                    <Plus className="h-4 w-4" />
                    Ajouter Chauffeur
                </button>
            </div>

            {/* Filter Bar */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
                    {['all', 'available', 'on_mission', 'off'].map(status => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={`px-3 py-1.5 text-sm font-medium rounded-full transition-colors whitespace-nowrap ${filterStatus === status
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                                }`}
                        >
                            {status === 'all' ? 'Tous' : status === 'available' ? 'Disponible' : status === 'on_mission' ? 'En Mission' : 'Repos'}
                            <span className="ml-1 opacity-60">({
                                status === 'all'
                                    ? drivers.length
                                    : drivers.filter(d => d.status === status).length
                            })</span>
                        </button>
                    ))}
                </div>
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <div className="relative flex-1 md:w-80">
                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                        <input
                            type="text"
                            placeholder="Rechercher par nom, email..."
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-blue-500 text-slate-200"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Drivers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDrivers.map(driver => (
                    <div key={driver.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all group">
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex gap-4">
                                <div className="h-12 w-12 rounded-full bg-slate-800 flex items-center justify-center text-lg font-bold text-blue-400">
                                    {driver.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-100 group-hover:text-blue-400 transition-colors">{driver.name}</h3>
                                    <div className="flex items-center gap-1 text-slate-500 text-sm">
                                        <MapPin className="h-3 w-3" /> {driver.location}
                                    </div>
                                </div>
                            </div>
                            {getStatusBadge(driver.status)}
                        </div>

                        <div className="space-y-3 border-t border-slate-800 pt-4 mb-4">
                            <div className="flex items-center gap-3 text-sm text-slate-400">
                                <Mail className="h-4 w-4 text-slate-500" /> {driver.email}
                            </div>
                            <div className="flex items-center gap-3 text-sm text-slate-400">
                                <Phone className="h-4 w-4 text-slate-500" /> {driver.phone}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 mb-6 bg-slate-950/50 p-3 rounded-xl">
                            <div className="text-center border-r border-slate-800">
                                <div className="text-xs text-slate-500 uppercase">Livraisons</div>
                                <div className="font-bold text-white">{driver.deliveries}</div>
                            </div>
                            <div className="text-center flex flex-col items-center">
                                <div className="text-xs text-slate-500 uppercase">Note</div>
                                <div className="font-bold text-white flex items-center gap-1">
                                    {driver.rating} <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-6">
                            {driver.certifications.map(cert => (
                                <span key={cert} className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded flex items-center gap-1">
                                    <Award className="h-3 w-3" /> {cert}
                                </span>
                            ))}
                        </div>

                        <div className="flex gap-2">
                            <button className="flex-1 py-2 text-sm font-medium text-slate-300 border border-slate-700 rounded-lg hover:bg-slate-800 transition-colors">
                                Profil Complet
                            </button>
                            <button className="flex-1 py-2 text-sm font-medium text-blue-400 border border-blue-900/50 bg-blue-900/10 rounded-lg hover:bg-blue-900/20 transition-colors">
                                Contacter
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Driver Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-white">Ajouter un Chauffeur</h2>
                            <button onClick={() => setIsAddModalOpen(false)} className="text-slate-500 hover:text-white">✕</button>
                        </div>

                        <form onSubmit={handleAddDriver} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Nom Complet</label>
                                <input
                                    type="text"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-200 focus:border-blue-500 outline-none"
                                    value={newDriver.nom}
                                    onChange={(e) => setNewDriver({ ...newDriver, nom: e.target.value })}
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Email</label>
                                <input
                                    type="email"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-200 focus:border-blue-500 outline-none"
                                    value={newDriver.email}
                                    onChange={(e) => setNewDriver({ ...newDriver, email: e.target.value })}
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Téléphone</label>
                                <input
                                    type="tel"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-200 focus:border-blue-500 outline-none"
                                    value={newDriver.telephone}
                                    onChange={(e) => setNewDriver({ ...newDriver, telephone: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Adresse</label>
                                <input
                                    type="text"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-200 focus:border-blue-500 outline-none"
                                    value={newDriver.adresse}
                                    onChange={(e) => setNewDriver({ ...newDriver, adresse: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Mot de Passe par défaut</label>
                                <input
                                    type="password"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-200 focus:border-blue-500 outline-none"
                                    value={newDriver.mot_de_passe}
                                    onChange={(e) => setNewDriver({ ...newDriver, mot_de_passe: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsAddModalOpen(false)}
                                    className="flex-1 px-4 py-2 border border-slate-800 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors"
                                >
                                    Annuler
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-2 bg-blue-600 rounded-lg text-white font-medium hover:bg-blue-700 transition-colors"
                                >
                                    Ajouter
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DriversPage;
