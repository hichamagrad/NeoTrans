// --- 1. Contraintes et Index ---

// User Constraints
CREATE CONSTRAINT IF NOT EXISTS FOR (u:User) REQUIRE u.email IS UNIQUE;

// Transport Constraints
CREATE CONSTRAINT IF NOT EXISTS FOR (t:Transport) REQUIRE t.code_suivi IS UNIQUE;

// Vehicle Constraints
CREATE CONSTRAINT IF NOT EXISTS FOR (v:Vehicle) REQUIRE v.immatriculation IS UNIQUE;

// Indexes for performance
CREATE INDEX IF NOT EXISTS FOR (c:City) ON (c.name);
CREATE INDEX IF NOT EXISTS FOR (c:Client) ON (c.userId);
CREATE INDEX IF NOT EXISTS FOR (d:Driver) ON (d.userId);

// --- 2. Données de Test (Seed Data) ---

// Cities
MERGE (c1:City {name: 'Casablanca', location: point({latitude: 33.5731, longitude: -7.5898})})
MERGE (c2:City {name: 'Rabat', location: point({latitude: 34.0209, longitude: -6.8416})})
MERGE (c3:City {name: 'Marrakech', location: point({latitude: 31.6295, longitude: -7.9811})})
MERGE (c4:City {name: 'Tanger', location: point({latitude: 35.7595, longitude: -5.8340})})
MERGE (c5:City {name: 'Agadir', location: point({latitude: 30.4278, longitude: -9.5981})});

// Users (Admin, Client, Drivers)
// Note: Passwords would be hashed in real app, these are placeholders for graph structure
MERGE (admin:User {email: 'admin@neotrans.ma', role: 'admin', name: 'Admin Principal'});

MERGE (uClient1:User {email: 'client1@societe.ma', role: 'client', name: 'Société Alpha'});
MERGE (client1:Client {name: 'Société Alpha', type: 'entreprise'})
MERGE (uClient1)-[:IS_CLIENT]->(client1);

MERGE (uDriver1:User {email: 'driver1@neotrans.ma', role: 'chauffeur', name: 'Ahmed Chauffeur'});
MERGE (driver1:Driver {name: 'Ahmed Chauffeur', license: 'B-12345', status: 'available'})
MERGE (uDriver1)-[:IS_DRIVER]->(driver1);

MERGE (uDriver2:User {email: 'driver2@neotrans.ma', role: 'chauffeur', name: 'Karim Transport'});
MERGE (driver2:Driver {name: 'Karim Transport', license: 'C-67890', status: 'available'})
MERGE (uDriver2)-[:IS_DRIVER]->(driver2);

// Vehicles
MERGE (v1:Vehicle {immatriculation: '12345-A-1', type: 'camion', capacity: 3500})
MERGE (v2:Vehicle {immatriculation: '67890-B-6', type: 'camionnette', capacity: 1200});

// Relationships examples (Managed dynamically usually)
// Example Route
MERGE (r1:Route {origin: 'Casablanca', destination: 'Rabat', distance_km: 87, duration: '1h 15m'});
