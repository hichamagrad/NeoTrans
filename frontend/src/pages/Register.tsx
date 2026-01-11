import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { UserPlus, Truck, User, Mail, Phone, MapPin, Lock, Shield } from 'lucide-react';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        nom: '',
        email: '',
        telephone: '',
        adresse: '',
        mot_de_passe: '',
        confirm_password: ''
    });
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (formData.mot_de_passe !== formData.confirm_password) {
            setError('Passwords do not match');
            return;
        }

        setIsSubmitting(true);
        try {
            await axios.post('/api/auth/register', {
                nom: formData.nom,
                email: formData.email,
                telephone: formData.telephone,
                adresse: formData.adresse,
                mot_de_passe: formData.mot_de_passe,
                role: 'client' // Default to client registration
            });

            // Redirect to login on success
            navigate('/login');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background py-10">
            {/* Background Blob Effects */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-primary opacity-20 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-secondary opacity-20 blur-[120px] rounded-full"></div>

            <div className="glass-panel p-10 rounded-2xl w-full max-w-2xl z-10 mx-4 border border-[var(--glass-border)]">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent mb-4 shadow-lg shadow-primary/30">
                        <Truck className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                        Create Account
                    </h1>
                    <p className="text-text-muted mt-2">Join NeoTrans Logistics Network</p>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-sm text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleRegister} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-medium text-text-muted ml-1">Company / Full Name</label>
                        <div className="relative group">
                            <User className="absolute left-3 top-3 w-5 h-5 text-text-muted group-focus-within:text-primary transition-colors" />
                            <input
                                name="nom"
                                type="text"
                                value={formData.nom}
                                onChange={handleChange}
                                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-slate-100 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-500"
                                placeholder="Entreprise SARL"
                                required
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-text-muted ml-1">Email Address</label>
                        <div className="relative group">
                            <Mail className="absolute left-3 top-3 w-5 h-5 text-text-muted group-focus-within:text-primary transition-colors" />
                            <input
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-slate-100 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-500"
                                placeholder="contact@entreprise.ma"
                                required
                            />
                        </div>
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-text-muted ml-1">Phone Number</label>
                        <div className="relative group">
                            <Phone className="absolute left-3 top-3 w-5 h-5 text-text-muted group-focus-within:text-primary transition-colors" />
                            <input
                                name="telephone"
                                type="tel"
                                value={formData.telephone}
                                onChange={handleChange}
                                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-slate-100 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-500"
                                placeholder="+212 6..."
                                required
                            />
                        </div>
                    </div>

                    {/* Address */}
                    <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-medium text-text-muted ml-1">Address</label>
                        <div className="relative group">
                            <MapPin className="absolute left-3 top-3 w-5 h-5 text-text-muted group-focus-within:text-primary transition-colors" />
                            <input
                                name="adresse"
                                type="text"
                                value={formData.adresse}
                                onChange={handleChange}
                                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-slate-100 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-500"
                                placeholder="123 Industrial Zone, Casablanca"
                                required
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-text-muted ml-1">Password</label>
                        <div className="relative group">
                            <Lock className="absolute left-3 top-3 w-5 h-5 text-text-muted group-focus-within:text-primary transition-colors" />
                            <input
                                name="mot_de_passe"
                                type="password"
                                value={formData.mot_de_passe}
                                onChange={handleChange}
                                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-slate-100 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-500"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    {/* Confirm Password */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-text-muted ml-1">Confirm Password</label>
                        <div className="relative group">
                            <Lock className="absolute left-3 top-3 w-5 h-5 text-text-muted group-focus-within:text-primary transition-colors" />
                            <input
                                name="confirm_password"
                                type="password"
                                value={formData.confirm_password}
                                onChange={handleChange}
                                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-slate-100 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-500"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <div className="md:col-span-2 pt-4">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full btn-primary py-3.5 flex items-center justify-center gap-2 group hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            <span>{isSubmitting ? 'Creating Account...' : 'Sign Up'}</span>
                            <UserPlus className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </form>

                <div className="mt-8 text-center border-t border-slate-800 pt-6">
                    <p className="text-sm text-text-muted">
                        Already have an account?{' '}
                        <Link to="/login" className="text-primary hover:text-accent font-medium transition-colors">
                            Log in here
                        </Link>
                    </p>
                </div>

                <div className="mt-8 text-center">
                    <p className="text-xs text-text-muted flex items-center justify-center gap-1">
                        <Shield className="w-3 h-3" />
                        Secured by NeoTrans Dual-Core Auth
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
