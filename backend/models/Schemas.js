const mongoose = require('mongoose');

// --- Utilisateur Schema ---
const UtilisateurSchema = new mongoose.Schema({
  nom_utilisateur: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mot_de_passe: { type: String, required: true }, // Hashed
  role: { type: String, enum: ['admin', 'client', 'chauffeur'], required: true },
  date_creation: { type: Date, default: Date.now }
});

// --- Client Schema ---
const ClientSchema = new mongoose.Schema({
  utilisateur_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur', required: true },
  nom: { type: String, required: true },
  type: { type: String, enum: ['particulier', 'entreprise'], default: 'particulier' },
  adresse: String,
  ville: String,
  pays: { type: String, default: 'Maroc' },
  telephone: String
});

// --- Chauffeur Schema ---
const ChauffeurSchema = new mongoose.Schema({
  utilisateur_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur', required: true },
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  telephone: { type: String, required: true },
  permis: { type: String, required: true },
  experience: { type: Number, default: 0 }, // Années
  statut: { type: String, enum: ['disponible', 'en_mission', 'repos'], default: 'disponible' },
  position_actuelle: {
    lat: Number,
    lng: Number
  }
});

// --- Vehicule Schema ---
const VehiculeSchema = new mongoose.Schema({
  immatriculation: { type: String, required: true, unique: true },
  type: { type: String, enum: ['camion', 'camionnette', 'moto', 'voiture'], required: true },
  capacite: Number, // en kg ou m3
  kilometrage: { type: Number, default: 0 },
  statut: { type: String, enum: ['disponible', 'en_maintenance', 'en_mission'], default: 'disponible' },
  date_derniere_revision: Date
});

// --- Itineraire Schema ---
const ItineraireSchema = new mongoose.Schema({
  origine: { type: String, required: true },
  destination: { type: String, required: true },
  distance_km: Number,
  duree_estimee: String // ex: "2h 30m"
});

// --- Transport Schema ---
const TransportSchema = new mongoose.Schema({
  code_suivi: { type: String, required: true, unique: true }, // Généré auto
  client_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
  chauffeur_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Chauffeur' },
  vehicule_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicule' },
  itineraire_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Itineraire' },
  type_transport: { type: String, enum: ['standard', 'express', 'fragile'], default: 'standard' },
  statut: { type: String, enum: ['en_attente', 'assigné', 'en_cours', 'livré', 'annulé'], default: 'en_attente' },
  date_depart: Date,
  date_arrivee_prevue: Date,
  date_arrivee_reelle: Date,
  date_creation: { type: Date, default: Date.now }
});
// Index pour recherche rapide
TransportSchema.index({ code_suivi: 1 });
TransportSchema.index({ client_id: 1 });
TransportSchema.index({ chauffeur_id: 1 });

// --- Colis Schema ---
const ColisSchema = new mongoose.Schema({
  transport_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Transport', required: true },
  description: String,
  poids: Number,
  volume: Number,
  type_marchandise: String,
  statut: { type: String, default: 'pris_en_charge' }
});

// --- Tracking Schema (High Volume) ---
const TrackingSchema = new mongoose.Schema({
  transport_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Transport', required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  vitesse: Number,
  horodatage: { type: Date, default: Date.now }
});
TrackingSchema.index({ transport_id: 1, horodatage: -1 });

// --- Evenement Schema (Incidents/Events) ---
const EvenementSchema = new mongoose.Schema({
  transport_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Transport', required: true },
  type_evenement: { type: String, enum: ['incident', 'retard', 'pause', 'info'], required: true },
  description: String,
  horodatage: { type: Date, default: Date.now }
});

// --- Facture Schema ---
const FactureSchema = new mongoose.Schema({
  transport_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Transport', required: true },
  client_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
  montant_ht: Number,
  tva: { type: Number, default: 20 }, // 20%
  montant_ttc: Number,
  date_emission: { type: Date, default: Date.now },
  statut: { type: String, enum: ['non_payee', 'payee'], default: 'non_payee' }
});

// --- Notification Schema ---
const NotificationSchema = new mongoose.Schema({
  utilisateur_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur', required: true },
  titre: String,
  message: String,
  lue: { type: Boolean, default: false },
  date_creation: { type: Date, default: Date.now }
});

module.exports = {
  Utilisateur: mongoose.model('Utilisateur', UtilisateurSchema),
  Client: mongoose.model('Client', ClientSchema),
  Chauffeur: mongoose.model('Chauffeur', ChauffeurSchema),
  Vehicule: mongoose.model('Vehicule', VehiculeSchema),
  Itineraire: mongoose.model('Itineraire', ItineraireSchema),
  Transport: mongoose.model('Transport', TransportSchema),
  Colis: mongoose.model('Colis', ColisSchema),
  Tracking: mongoose.model('Tracking', TrackingSchema),
  Evenement: mongoose.model('Evenement', EvenementSchema),
  Facture: mongoose.model('Facture', FactureSchema),
  Notification: mongoose.model('Notification', NotificationSchema)
};
