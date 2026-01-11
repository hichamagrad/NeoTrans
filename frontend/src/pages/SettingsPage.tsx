import React, { useState } from 'react';
import {
    Bell,
    User,
    CreditCard,
    Monitor,
    Save,
    Shield,
    HelpCircle,
    Upload,
    Trash2,
    FileText,
    Link as LinkIcon
} from 'lucide-react';

const SettingsPage = () => {
    const [activeTab, setActiveTab] = useState('profile');

    const menuItems = [
        { id: 'profile', label: 'Profil & Compte', icon: User },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'security', label: 'Sécurité & Accès', icon: Shield },
        { id: 'preferences', label: 'Préférences', icon: Monitor },
        { id: 'integrations', label: 'Intégrations', icon: LinkIcon },
        { id: 'billing', label: 'Facturation', icon: CreditCard },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-100">Paramètres</h1>
                    <p className="text-slate-500">Configuration générale de la plateforme</p>
                </div>
                {activeTab === 'profile' && (
                    <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                        <Save className="h-4 w-4" />
                        Enregistrer les Modifications
                    </button>
                )}
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar Navigation */}
                <div className="lg:w-64 flex-shrink-0 space-y-6">
                    <nav className="space-y-1">
                        {menuItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all ${activeTab === item.id
                                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                                        : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                                    }`}
                            >
                                <item.icon className="h-5 w-5" />
                                {item.label}
                            </button>
                        ))}
                    </nav>

                    {/* Help Widget */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                        <div className="flex items-start gap-3 mb-3">
                            <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                                <HelpCircle className="h-5 w-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-200 text-sm">Besoin d'aide?</h4>
                                <p className="text-xs text-slate-500 mt-1">Consultez notre documentation ou contactez le support</p>
                            </div>
                        </div>
                        <button className="w-full py-2 text-sm font-medium text-blue-400 border border-blue-900/50 bg-blue-900/10 rounded-lg hover:bg-blue-900/20 transition-colors flex items-center justify-center gap-2">
                            <FileText className="h-4 w-4" />
                            Documentation
                        </button>
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl p-6 lg:p-8">
                    {activeTab === 'profile' && (
                        <div className="space-y-8">
                            <div className="flex items-center gap-2 text-blue-400 mb-6">
                                <User className="h-5 w-5" />
                                <h3 className="font-bold">Informations du Profil</h3>
                            </div>

                            {/* Profile Photo */}
                            <div className="flex gap-6 items-center p-4 bg-slate-950/50 rounded-xl border border-slate-800">
                                <div className="h-20 w-20 rounded-full bg-blue-600 flex items-center justify-center text-2xl font-bold text-white shadow-lg">
                                    NT
                                </div>
                                <div className="space-y-2">
                                    <h4 className="font-medium text-slate-200">Photo de Profil</h4>
                                    <p className="text-xs text-slate-500">Format JPG, PNG. Taille maximale 2MB.</p>
                                    <div className="flex gap-3 mt-2">
                                        <button className="flex items-center gap-2 px-3 py-1.5 border border-slate-700 rounded-lg text-slate-300 text-xs font-medium hover:bg-slate-800 hover:text-white transition-colors">
                                            <Upload className="h-3 w-3" /> Télécharger
                                        </button>
                                        <button className="flex items-center gap-2 px-3 py-1.5 border border-slate-700 rounded-lg text-slate-300 text-xs font-medium hover:bg-red-900/20 hover:text-red-400 hover:border-red-900/50 transition-colors">
                                            <Trash2 className="h-3 w-3" /> Supprimer
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Form Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Nom de l'entreprise</label>
                                    <input type="text" defaultValue="NeoTrans" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-200 focus:border-blue-500 focus:outline-none transition-colors" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Numéro SIRET</label>
                                    <input type="text" defaultValue="123 456 789 00012" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-200 focus:border-blue-500 focus:outline-none transition-colors" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Email principal</label>
                                    <input type="email" defaultValue="admin@neotrans.fr" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-200 focus:border-blue-500 focus:outline-none transition-colors" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Téléphone</label>
                                    <input type="tel" defaultValue="+33 1 23 45 67 89" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-200 focus:border-blue-500 focus:outline-none transition-colors" />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Adresse</label>
                                    <input type="text" defaultValue="123 Rue du Commerce" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-200 focus:border-blue-500 focus:outline-none transition-colors" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Ville</label>
                                    <input type="text" defaultValue="Paris" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-200 focus:border-blue-500 focus:outline-none transition-colors" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Code Postal</label>
                                    <input type="text" defaultValue="75001" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-200 focus:border-blue-500 focus:outline-none transition-colors" />
                                </div>
                            </div>

                            <div className="pt-6 border-t border-slate-800">
                                <h4 className="font-bold text-slate-200 mb-4">Informations Légales</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Numéro TVA</label>
                                        <input type="text" defaultValue="FR12345678901" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-200 focus:border-blue-500 focus:outline-none transition-colors" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Licence Transport</label>
                                        <input type="text" defaultValue="LI-2024-FR-001" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-200 focus:border-blue-500 focus:outline-none transition-colors" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'notifications' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-bold text-white mb-1">Préférences de Notification</h3>
                                <p className="text-slate-500 text-sm">Gérez comment vous souhaitez être alerté</p>
                            </div>
                            <div className="space-y-4">
                                {['Alertes Transport en cours', 'Nouveaux incidents', 'Rapports mensuels', 'Mises à jour système'].map((item, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 bg-slate-950/50 rounded-xl border border-slate-800">
                                        <span className="font-medium text-slate-300">{item}</span>
                                        <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out rounded-full bg-blue-600 cursor-pointer">
                                            <span className="absolute left-6 top-1 w-4 h-4 rounded-full bg-white transition-transform duration-200" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'security' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-bold text-white mb-1">Sécurité</h3>
                                <p className="text-slate-500 text-sm">Mot de passe et authentification</p>
                            </div>
                            <div className="flex items-center justify-between p-4 bg-slate-950/50 rounded-xl border border-slate-800">
                                <div>
                                    <p className="font-bold text-white">Changer de mot de passe</p>
                                    <p className="text-xs text-slate-500">Dernière modification il y a 3 mois</p>
                                </div>
                                <button className="px-4 py-2 border border-slate-700 rounded-lg text-slate-300 text-sm hover:bg-slate-800">Modifier</button>
                            </div>
                            <div className="flex items-center justify-between p-4 bg-slate-950/50 rounded-xl border border-slate-800">
                                <div>
                                    <p className="font-bold text-white">Authentification à deux facteurs (2FA)</p>
                                    <p className="text-xs text-slate-500">Ajouter une couche de sécurité supplémentaire</p>
                                </div>
                                <button className="px-4 py-2 bg-blue-600 rounded-lg text-white text-sm hover:bg-blue-700">Activer</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
