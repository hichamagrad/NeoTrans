import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    MapPin,
    Truck,
    BarChart3,
    ShieldCheck,
    ChevronRight,
    Globe,
    Users
} from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-slate-900 text-white font-sans overflow-x-hidden">
            {/* Header */}
            <header className="fixed w-full top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-700">
                <div className="container mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <div className="bg-blue-600 p-2 rounded-lg">
                            <Truck className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
                            NeoTrans
                        </span>
                    </div>

                    <nav className="hidden md:flex space-x-8 text-sm font-medium text-slate-300">
                        <a href="#features" className="hover:text-blue-400 transition-colors">Fonctionnalités</a>
                        <a href="#about" className="hover:text-blue-400 transition-colors">À propos</a>
                        <a href="#interface" className="hover:text-blue-400 transition-colors">Interface</a>
                        <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
                    </nav>

                    <div className="flex items-center space-x-4">
                        <Link to="/login" className="text-slate-300 hover:text-white font-medium text-sm transition-colors">
                            Connexion
                        </Link>
                        <Link to="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full font-medium text-sm transition-all shadow-lg hover:shadow-blue-500/25">
                            Essai Gratuit
                        </Link>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-900 to-slate-900"></div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="lg:w-1/2 text-center lg:text-left"
                        >
                            <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-3 py-1 mb-6">
                                <span className="flex h-2 w-2 rounded-full bg-blue-400 animate-pulse"></span>
                                <span className="text-xs font-medium text-blue-300">La solution logistique nouvelle génération</span>
                            </div>

                            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
                                Gérez vos transports <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400">
                                    en temps réel
                                </span>
                            </h1>

                            <p className="text-lg text-slate-400 mb-8 max-w-xl mx-auto lg:mx-0">
                                Plateforme de suivi logistique moderne avec GPS en temps réel, gestion de flotte et analytics avancés pour optimiser vos opérations.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                                <Link to="/login" className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg hover:shadow-blue-500/30 transition-all flex items-center justify-center space-x-2">
                                    <span>Commencer Gratuitement</span>
                                    <ChevronRight className="h-4 w-4" />
                                </Link>
                                <button className="w-full sm:w-auto px-8 py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl font-bold transition-all flex items-center justify-center">
                                    Voir la démo
                                </button>
                            </div>

                            <div className="mt-12 flex items-center justify-center lg:justify-start space-x-8 text-slate-400">
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-white">10K+</div>
                                    <div className="text-xs">Clients actifs</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-white">500+</div>
                                    <div className="text-xs">Flottes</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-white">99.9%</div>
                                    <div className="text-xs">Fiabilité</div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="lg:w-1/2"
                        >
                            <div className="relative">
                                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur opacity-30"></div>
                                <div className="relative bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-2xl">
                                    {/* Mock UI Card */}
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-10 h-10 rounded-full bg-blue-600/20 flex items-center justify-center">
                                                <Truck className="h-5 w-5 text-blue-400" />
                                            </div>
                                            <div>
                                                <div className="font-semibold">Livraison #TR-8832</div>
                                                <div className="text-xs text-slate-400">En cours d'acheminement</div>
                                            </div>
                                        </div>
                                        <div className="px-3 py-1 bg-green-500/10 text-green-400 text-xs font-medium rounded-full">
                                            En route
                                        </div>
                                    </div>

                                    <div className="h-48 bg-slate-900 rounded-xl mb-4 relative overflow-hidden flex items-center justify-center border border-slate-700 text-slate-600">
                                        <MapPin className="h-12 w-12 opacity-20" />
                                        <div className="absolute bottom-4 left-4 bg-slate-800/90 backdrop-blur p-2 rounded-lg border border-slate-700 text-xs">
                                            <span className="text-slate-400">Destination:</span> <span className="text-white">Casablanca, MA</span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-slate-900 p-3 rounded-lg border border-slate-700">
                                            <div className="text-xs text-slate-500 mb-1">Vitesse Moyenne</div>
                                            <div className="text-lg font-bold">85 km/h</div>
                                        </div>
                                        <div className="bg-slate-900 p-3 rounded-lg border border-slate-700">
                                            <div className="text-xs text-slate-500 mb-1">Temps Restant</div>
                                            <div className="text-lg font-bold">45 min</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 bg-slate-900">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold mb-4">Fonctionnalités puissantes</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">
                            Tout ce dont vous avez besoin pour gérer votre flotte de manière efficace et sécurisée.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: MapPin, title: "Suivi GPS", desc: "Localisation précise de tous vos véhicules en temps réel." },
                            { icon: BarChart3, title: "Analyses de Flotte", desc: "Rapports détaillés sur la consommation et les performances." },
                            { icon: ShieldCheck, title: "Sécurité", desc: "Alertes instantanées en cas d'incidents ou comportements anormaux." },
                            { icon: Users, title: "Personnel", desc: "Gestion simplifiée des chauffeurs et de leurs plannings." }
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -5 }}
                                className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-colors"
                            >
                                <div className="w-12 h-12 bg-blue-600/10 rounded-xl flex items-center justify-center mb-4">
                                    <feature.icon className="h-6 w-6 text-blue-400" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Interface Section */}
            <section id="interface" className="py-20 bg-slate-800/30">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl lg:text-4xl font-bold mb-4">Interface intuitive</h2>
                    <p className="text-slate-400 mb-12">Pensée pour l'efficacité et la simplicité d'utilisation.</p>

                    <div className="relative max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
                        <div className="absolute inset-0 bg-blue-600/5 mix-blend-overlay pointer-events-none"></div>
                        {/* Abstract representation of dashboard or car interior as per user image */}
                        <div className="bg-slate-900 aspect-video flex items-center justify-center relative">
                            {/* This could be an actual screenshot or image */}
                            <div className="text-slate-600 flex flex-col items-center">
                                <Globe className="h-24 w-24 mb-4 opacity-20" />
                                <p className="text-sm uppercase tracking-widest opacity-40">NeoTrans Dashboard View</p>
                            </div>
                            {/* Overlay gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-b from-blue-900 to-slate-900 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
                <div className="container mx-auto px-6 text-center relative z-10">
                    <h2 className="text-3xl lg:text-4xl font-bold mb-6">Prêt à transformer votre logistique ?</h2>
                    <p className="text-blue-200 mb-8 text-lg">Rejoignez des centaines d'entreprises qui font confiance à NeoTrans.</p>
                    <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
                        <Link to="/login" className="bg-white text-blue-900 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-xl">
                            Commencer gratuitement
                        </Link>
                        <button className="px-8 py-4 rounded-xl font-bold border border-blue-400 text-blue-100 hover:bg-blue-800/50 transition-colors">
                            Contacter l'équipe
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-950 py-12 border-t border-slate-800">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-4 gap-8 mb-8">
                        <div className="col-span-1 md:col-span-2">
                            <div className="flex items-center space-x-2 mb-4">
                                <div className="bg-blue-600 p-1.5 rounded-lg">
                                    <Truck className="h-4 w-4 text-white" />
                                </div>
                                <span className="text-lg font-bold text-white">NeoTrans</span>
                            </div>
                            <p className="text-slate-500 text-sm max-w-xs">
                                La plateforme de référence pour la gestion logistique intelligente au Maroc et en Afrique.
                            </p>
                        </div>

                        <div>
                            <h4 className="font-bold text-white mb-4">Produit</h4>
                            <ul className="space-y-2 text-sm text-slate-400">
                                <li><a href="#" className="hover:text-blue-400">Fonctionnalités</a></li>
                                <li><a href="#" className="hover:text-blue-400">Tarifs</a></li>
                                <li><a href="#" className="hover:text-blue-400">API</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold text-white mb-4">Entreprise</h4>
                            <ul className="space-y-2 text-sm text-slate-400">
                                <li><a href="#" className="hover:text-blue-400">À propos</a></li>
                                <li><a href="#" className="hover:text-blue-400">Carrières</a></li>
                                <li><a href="#" className="hover:text-blue-400">Contact</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs text-slate-600">
                        <p>&copy; 2024 NeoTrans Inc. Tous droits réservés.</p>
                        <div className="flex space-x-4 mt-4 md:mt-0">
                            <a href="#" className="hover:text-slate-400">Confidentialité</a>
                            <a href="#" className="hover:text-slate-400">Conditions</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
