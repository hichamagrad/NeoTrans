import React, { useState } from 'react';
import {
    Search,
    List,
    ChevronRight,
    Truck,
    Navigation
} from 'lucide-react';
import MapComponent from '../components/MapComponent';

const TrackingPage = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [activeVehicleId, setActiveVehicleId] = useState<string | null>(null);

    // Mock live data
    const vehicles = [
        { id: '1', name: 'FR-456-AB', driver: 'Jean Dupont', lat: 33.5731, lng: -7.5898, speed: 65, status: 'moving' },
        { id: '2', name: 'FR-789-CD', driver: 'Marie Martin', lat: 34.0209, lng: -6.8416, speed: 0, status: 'stopped' },
        { id: '3', name: 'FR-321-EF', driver: 'Pierre Bernard', lat: 31.6295, lng: -7.9811, speed: 82, status: 'moving' },
        { id: '4', name: 'FR-654-GH', driver: 'Sophie Dubois', lat: 35.7595, lng: -5.8340, speed: 55, status: 'moving' },
    ]

    const tracks = vehicles.map(v => ({
        latitude: v.lat,
        longitude: v.lng,
        transport_id: v.name,
        vitesse: v.speed
    }));

    return (
        <div className="h-[calc(100vh-6rem)] flex -m-6 relative overflow-hidden">
            {/* Map Area */}
            <div className="flex-1 relative z-0 h-full w-full">
                <MapComponent tracks={tracks} />

                {/* Overlay Toggle Mobile */}
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="absolute top-4 left-4 z-[400] bg-slate-900 border border-slate-700 p-2 rounded-lg text-white md:hidden shadow-xl"
                >
                    <List className="h-6 w-6" />
                </button>
            </div>

            {/* Sidebar Overlay */}
            <div className={`${sidebarOpen ? 'w-80 translate-x-0' : 'w-0 translate-x-full'} transition-all duration-300 bg-slate-900 border-l border-slate-800 flex flex-col z-10 absolute right-0 top-0 bottom-0 md:relative`}>
                <div className="p-4 border-b border-slate-800">
                    <h2 className="font-bold text-lg text-slate-100 flex items-center gap-2">
                        <Navigation className="h-5 w-5 text-blue-500" />
                        Suivi en temps réel
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">{vehicles.length} véhicules connectés</p>
                </div>

                <div className="p-4 border-b border-slate-800">
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                        <input
                            type="text"
                            placeholder="Chercher véhicule..."
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-blue-500"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-2">
                    {vehicles.map(v => (
                        <div
                            key={v.id}
                            onClick={() => setActiveVehicleId(v.id)}
                            className={`p-3 rounded-xl border cursor-pointer transition-all ${activeVehicleId === v.id ? 'bg-blue-600/10 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.15)]' : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'}`}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                    <Truck className={`h-4 w-4 ${v.status === 'moving' ? 'text-green-400' : 'text-orange-400'}`} />
                                    <span className="font-bold text-slate-200 text-sm">{v.name}</span>
                                </div>
                                <span className={`text-xs px-1.5 py-0.5 rounded border ${v.status === 'moving' ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-orange-500/10 border-orange-500/20 text-orange-400'}`}>
                                    {v.speed} km/h
                                </span>
                            </div>
                            <div className="flex items-center justify-between text-xs text-slate-500">
                                <span>{v.driver}</span>
                                <ChevronRight className="h-4 w-4 opacity-50" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TrackingPage;
