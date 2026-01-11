import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
// import L from 'leaflet'; // We might need this back if we customize icons, but for now lint complains

// Fix for default marker icon
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const MapComponent = ({ tracks }: { tracks: any[] }) => {
    // Center on Morocco roughly

    return (
        <div className="h-[400px] w-full rounded-xl overflow-hidden border border-white/10 relative z-0">
            <MapContainer center={[31.7917, -7.0926]} zoom={6} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {tracks.map((t, i) => (
                    t.latitude && t.longitude && (
                        <Marker key={i} position={[t.latitude, t.longitude]}>
                            <Popup>
                                Transport: {t.transport_id} <br /> Speed: {t.vitesse} km/h
                            </Popup>
                        </Marker>
                    )
                ))}
            </MapContainer>
        </div>
    );
};

export default MapComponent;
