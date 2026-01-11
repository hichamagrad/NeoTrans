import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { CreditCard, Download, FileText, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const InvoicesPage = () => {
    const [invoices, setInvoices] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchInvoices = async () => {
            try {
                const user = JSON.parse(localStorage.getItem('user') || '{}');
                const res = await axios.get(`/api/invoices?client_id=${user.id}`);
                setInvoices(res.data);
            } catch (error) {
                console.error(error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchInvoices();
    }, []);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'payee': return 'text-green-500 bg-green-500/10 border-green-500/20';
            case 'en_attente': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
            case 'en_retard': return 'text-red-500 bg-red-500/10 border-red-500/20';
            default: return 'text-slate-500 bg-slate-500/10 border-slate-500/20';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'payee': return <CheckCircle className="w-4 h-4" />;
            case 'en_attente': return <Clock className="w-4 h-4" />;
            case 'en_retard': return <AlertCircle className="w-4 h-4" />;
            default: return <FileText className="w-4 h-4" />;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Billing & Invoices</h1>
                    <p className="text-text-muted">Manage your payments and download invoices</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-panel p-6 rounded-xl border border-white/5">
                    <p className="text-text-muted text-sm mb-1">Outstanding Balance</p>
                    <h3 className="text-3xl font-bold text-white">12,450.00 MAD</h3>
                </div>
                <div className="glass-panel p-6 rounded-xl border border-white/5">
                    <p className="text-text-muted text-sm mb-1">Last Payment</p>
                    <h3 className="text-3xl font-bold text-green-400">4,200.00 MAD</h3>
                    <p className="text-xs text-text-muted mt-1">on Jan 15, 2024</p>
                </div>
                <div className="glass-panel p-6 rounded-xl border border-white/5 bg-gradient-to-br from-blue-600/20 to-purple-600/20">
                    <p className="text-blue-200 text-sm mb-1">Payment Method</p>
                    <div className="flex items-center gap-2 mt-1">
                        <CreditCard className="text-blue-400" />
                        <span className="font-bold text-white">VISA **** 4242</span>
                    </div>
                </div>
            </div>

            <div className="glass-panel rounded-xl overflow-hidden">
                <div className="p-6 border-b border-white/5">
                    <h2 className="text-lg font-bold">Invoice History</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-surface/50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-text-muted uppercase tracking-wider">Invoice ID</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-text-muted uppercase tracking-wider">Date</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-text-muted uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-text-muted uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-right text-xs font-semibold text-text-muted uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {isLoading ? (
                                <tr><td colSpan={5} className="p-8 text-center text-text-muted">Loading invoices...</td></tr>
                            ) : invoices.length === 0 ? (
                                <tr><td colSpan={5} className="p-8 text-center text-text-muted">No invoices found.</td></tr>
                            ) : (
                                invoices.map((invoice) => (
                                    <tr key={invoice._id} className="hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4 text-sm font-medium text-white">
                                            {invoice.code_facture}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-text-muted">
                                            {new Date(invoice.date_emission).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-sm font-bold text-white">
                                            {invoice.montant.toFixed(2)} MAD
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(invoice.statut)}`}>
                                                {getStatusIcon(invoice.statut)}
                                                {invoice.statut.replace('_', ' ').toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="p-2 hover:bg-white/10 rounded-lg text-text-muted hover:text-white transition-colors">
                                                <Download className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default InvoicesPage;
