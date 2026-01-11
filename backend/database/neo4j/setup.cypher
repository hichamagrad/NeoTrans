// Constraints
CREATE CONSTRAINT user_email_unique IF NOT EXISTS FOR (u:User) REQUIRE u.email IS UNIQUE;
CREATE CONSTRAINT transport_code_unique IF NOT EXISTS FOR (t:Transport) REQUIRE t.code_suivi IS UNIQUE;
CREATE CONSTRAINT vehicle_immat_unique IF NOT EXISTS FOR (v:Vehicle) REQUIRE v.immatriculation IS UNIQUE;
CREATE CONSTRAINT client_id_unique IF NOT EXISTS FOR (c:Client) REQUIRE c.client_id IS UNIQUE;
CREATE CONSTRAINT driver_id_unique IF NOT EXISTS FOR (d:Driver) REQUIRE d.chauffeur_id IS UNIQUE;

// Indexes
CREATE INDEX transport_status_idx IF NOT EXISTS FOR (t:Transport) ON (t.status);
CREATE INDEX tracking_timestamp_idx IF NOT EXISTS FOR (tp:TrackingPoint) ON (tp.timestamp);

// Cities
MERGE (c:City {name: 'Casablanca'}) SET c.location = point({latitude: 33.5731, longitude: -7.5898});
MERGE (c:City {name: 'Rabat'}) SET c.location = point({latitude: 34.0209, longitude: -6.8416});
MERGE (c:City {name: 'Tanger'}) SET c.location = point({latitude: 35.7595, longitude: -5.8340});
MERGE (c:City {name: 'Marrakech'}) SET c.location = point({latitude: 31.6295, longitude: -7.9811});
MERGE (c:City {name: 'Agadir'}) SET c.location = point({latitude: 30.4278, longitude: -9.5981});
MERGE (c:City {name: 'Fes'}) SET c.location = point({latitude: 34.0181, longitude: -5.0078});

// Routes (Using MATCH to ensure variables are bound in the same query)
MATCH (c1:City {name: 'Casablanca'}), (c2:City {name: 'Rabat'}) MERGE (c1)-[:CONNECTED_TO {distance_km: 87}]->(c2);
MATCH (c2:City {name: 'Rabat'}), (c3:City {name: 'Tanger'}) MERGE (c2)-[:CONNECTED_TO {distance_km: 250}]->(c3);
MATCH (c1:City {name: 'Casablanca'}), (c4:City {name: 'Marrakech'}) MERGE (c1)-[:CONNECTED_TO {distance_km: 240}]->(c4);
MATCH (c4:City {name: 'Marrakech'}), (c5:City {name: 'Agadir'}) MERGE (c4)-[:CONNECTED_TO {distance_km: 260}]->(c5);
