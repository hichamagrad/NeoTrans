import React, { useState, useEffect } from 'react';
import {
    Truck,
    Wrench,
    AlertTriangle,
    CheckCircle,
    MapPin,
    Filter,
    Plus,
    Search
} from 'lucide-react';

import axios from 'axios';

const FleetPage = () => {
    const [vehicles, setVehicles] = useState<any[]>([]);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [newVehicle, setNewVehicle] = useState({
        immatriculation: '',
        type: 'Camion',
        capacite: 0,
        kilometrage: 0
    });
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    const filteredVehicles = vehicles.filter(vehicle => {
        const matchesSearch =
            vehicle.plate.toLowerCase().includes(searchTerm.toLowerCase()) ||
            vehicle.model.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'all' || vehicle.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    useEffect(() => {
        const fetchVehicles = async () => {
            try {
                const res = await axios.get('/api/vehicles');
                // Map API data to UI format
                const mapped = res.data.map((v: any) => ({
                    id: v._id,
                    plate: v.immatriculation,
                    model: v.type,

                    status: v.statut === 'en_mission' ? 'en_route' :
                        v.statut === 'disponible' ? 'available' :
                            v.statut === 'maintenance' || v.statut === 'en_maintenance' ? 'maintenance' : v.statut,
                    driver: '---', // Not in vehicle model yet
                    location: 'Entrepôt Central', // Mock
                    fuel: Math.floor(Math.random() * 40) + 60, // Mock: 60-100%
                    active_mission: v.statut === 'en_mission' ? 'MISSION-LIVE' : null
                }));
                setVehicles(mapped);
            } catch (error) {
                console.error('Error fetching vehicles:', error);
            }
        };
        fetchVehicles();
    }, []);

    const handleAddVehicle = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await axios.post('/api/vehicles', newVehicle);

            setIsAddModalOpen(false);
            // Re-fetch vehicles
            const res = await axios.get('/api/vehicles');
            const mapped = res.data.map((v: any) => ({
                id: v._id,
                plate: v.immatriculation,
                model: v.type,
                status: v.statut === 'en_mission' ? 'en_route' :
                    v.statut === 'disponible' ? 'available' :
                        v.statut === 'maintenance' || v.statut === 'en_maintenance' ? 'maintenance' : v.statut,
                driver: '---',
                location: 'Entrepôt Central',
                fuel: Math.floor(Math.random() * 40) + 60,
                active_mission: v.statut === 'en_mission' ? 'MISSION-LIVE' : null
            }));
            setVehicles(mapped);

            // Reset form
            setNewVehicle({
                immatriculation: '',
                type: 'Camion',
                capacite: 0,
                kilometrage: 0
            });
        } catch (error) {
            console.error('Error creating vehicle:', error);
            alert("Erreur lors de la création du véhicule");
        }
    };

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'en_route': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
            case 'available': return 'bg-green-500/10 text-green-400 border-green-500/20';
            case 'maintenance': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
            case 'incident': return 'bg-red-500/10 text-red-400 border-red-500/20';
            default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
        }
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'en_route': return 'En Route';
            case 'available': return 'Disponible';
            case 'maintenance': return 'Maintenance';
            case 'incident': return 'Incident';
            default: return status;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-100">Gestion de la Flotte</h1>
                    <p className="text-slate-500">Supervisez l'état, la localisation et la disponibilité de vos véhicules</p>
                </div>
                <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                    <Plus className="h-4 w-4" />
                    Ajouter Véhicule
                </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
                    <div>
                        <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Flotte Totale</p>
                        <p className="text-2xl font-bold text-slate-100">47</p>
                    </div>
                    <div className="p-2 bg-slate-800 rounded-lg text-slate-400"><Truck className="h-5 w-5" /></div>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
                    <div>
                        <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">En Route</p>
                        <p className="text-2xl font-bold text-blue-400">28</p>
                    </div>
                    <div className="p-2 bg-blue-900/30 rounded-lg text-blue-400"><MapPin className="h-5 w-5" /></div>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
                    <div>
                        <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Maintenance</p>
                        <p className="text-2xl font-bold text-orange-400">3</p>
                    </div>
                    <div className="p-2 bg-orange-900/30 rounded-lg text-orange-400"><AlertTriangle className="h-5 w-5" /></div>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
                    <div>
                        <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Disponible</p>
                        <p className="text-2xl font-bold text-green-400">16</p>
                    </div>
                    <div className="p-2 bg-green-900/30 rounded-lg text-green-400"><CheckCircle className="h-5 w-5" /></div>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
                    {['all', 'en_route', 'available', 'maintenance'].map(status => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={`px-3 py-1.5 text-sm font-medium rounded-full transition-colors whitespace-nowrap ${filterStatus === status
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                                }`}
                        >
                            {status === 'all' ? 'Tous' : getStatusLabel(status)} ({
                                status === 'all'
                                    ? vehicles.length
                                    : vehicles.filter(v => v.status === status).length
                            })
                        </button>
                    ))}
                </div>

                <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Rechercher (Immat, Type)..."
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-blue-500 text-slate-200"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* Vehicle Card Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredVehicles.map(vehicle => (
                    <div key={vehicle.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-colors">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-slate-800 rounded-xl">
                                    <Truck className="h-6 w-6 text-slate-300" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-100">{vehicle.plate}</h3>
                                    <p className="text-xs text-slate-500">{vehicle.model}</p>
                                </div>
                            </div>
                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${getStatusStyle(vehicle.status)}`}>
                                {getStatusLabel(vehicle.status)}
                            </span>
                        </div>

                        <div className="space-y-3 mb-6">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-slate-500">Chauffeur</span>
                                <span className="text-slate-300 font-medium">{vehicle.driver || '---'}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-slate-500">Localisation</span>
                                <span className="text-slate-300 flex items-center gap-1">
                                    <MapPin className="h-3 w-3" /> {vehicle.location}
                                </span>
                            </div>
                            {vehicle.active_mission && (
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-500">Mission</span>
                                    <span className="text-blue-400 font-mono">{vehicle.active_mission}</span>
                                </div>
                            )}
                        </div>

                        {/* Fuel Bar */}
                        <div className="space-y-1.5">
                            <div className="flex justify-between text-xs">
                                <span className="text-slate-500">Carburant</span>
                                <span className={`${vehicle.fuel < 25 ? 'text-red-400' : 'text-slate-400'}`}>{vehicle.fuel}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                                <div
                                    className={`h-full rounded-full ${vehicle.fuel < 25 ? 'bg-red-500' : 'bg-green-500'}`}
                                    style={{ width: `${vehicle.fuel}%` }}
                                />
                            </div>
                        </div>

                        <div className="mt-6 flex gap-2">
                            <button className="flex-1 py-2 text-sm font-medium text-slate-300 border border-slate-700 rounded-lg hover:bg-slate-800 transition-colors">
                                Détails
                            </button>
                            <button className="flex-1 py-2 text-sm font-medium text-blue-400 border border-blue-900/50 bg-blue-900/10 rounded-lg hover:bg-blue-900/20 transition-colors">
                                Voir sur la carte
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Vehicle Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-white">Ajouter un Véhicule</h2>
                            <button onClick={() => setIsAddModalOpen(false)} className="text-slate-500 hover:text-white">✕</button>
                        </div>

                        <form onSubmit={handleAddVehicle} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Immatriculation</label>
                                <input
                                    type="text"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-200 focus:border-blue-500 outline-none"
                                    value={newVehicle.immatriculation}
                                    onChange={(e) => setNewVehicle({ ...newVehicle, immatriculation: e.target.value })}
                                    placeholder="AB-123-CD"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Type</label>
                                <select
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-200 focus:border-blue-500 outline-none"
                                    value={newVehicle.type}
                                    onChange={(e) => setNewVehicle({ ...newVehicle, type: e.target.value })}
                                    required
                                >
                                    <option value="Camion">Camion</option>
                                    <option value="Fourgon">Fourgon</option>
                                    <option value="Voiture">Voiture</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Capacité (m³)</label>
                                <input
                                    type="number"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-200 focus:border-blue-500 outline-none"
                                    value={newVehicle.capacite}
                                    onChange={(e) => setNewVehicle({ ...newVehicle, capacite: parseInt(e.target.value) })}
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Kilométrage</label>
                                <input
                                    type="number"
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-slate-200 focus:border-blue-500 outline-none"
                                    value={newVehicle.kilometrage}
                                    onChange={(e) => setNewVehicle({ ...newVehicle, kilometrage: parseInt(e.target.value) })}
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

export default FleetPage;
