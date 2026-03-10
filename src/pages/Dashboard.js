import React, { useState, useEffect } from 'react';
import api from '../services/api';

function Dashboard() {
    const [stats, setStats] = useState({
        clients: 0,
        contrats: 0,
        sinistres: 0,
        paiements: 0
    });

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        const [clients, contrats, sinistres, paiements] = 
            await Promise.all([
                api.get('/clients'),
                api.get('/contrats'),
                api.get('/sinistres'),
                api.get('/paiements')
            ]);
        setStats({
            clients: Array.isArray(clients.data) ? 
                clients.data.length : 0,
            contrats: Array.isArray(contrats.data) ? 
                contrats.data.length : 0,
            sinistres: Array.isArray(sinistres.data) ? 
                sinistres.data.length : 0,
            paiements: Array.isArray(paiements.data) ? 
                paiements.data.length : 0,
            totalPrimes: Array.isArray(contrats.data) ?
                contrats.data.reduce((sum, c) => 
                    sum + (c.prime || 0), 0) : 0,
            totalPaiements: Array.isArray(paiements.data) ?
                paiements.data.reduce((sum, p) => 
                    sum + (p.montant || 0), 0) : 0
        });
    };

    return (
        <div className="container mt-4">
            <h2>📊 Dashboard</h2>
            <p className="text-muted">
                Bienvenue dans votre tableau de bord !
            </p>

            {/* Statistiques */}
            <div className="row mb-4">
                <div className="col-md-3 mb-3">
                    <div className="card bg-primary text-white shadow">
                        <div className="card-body text-center">
                            <h1>{stats.clients}</h1>
                            <h5>👥 Clients</h5>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 mb-3">
                    <div className="card bg-success text-white shadow">
                        <div className="card-body text-center">
                            <h1>{stats.contrats}</h1>
                            <h5>📋 Contrats</h5>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 mb-3">
                    <div className="card bg-warning text-white shadow">
                        <div className="card-body text-center">
                            <h1>{stats.sinistres}</h1>
                            <h5>⚠️ Sinistres</h5>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 mb-3">
                    <div className="card bg-info text-white shadow">
                        <div className="card-body text-center">
                            <h1>{stats.paiements}</h1>
                            <h5>💰 Paiements</h5>
                        </div>
                    </div>
                </div>
            </div>

            {/* Totaux */}
            <div className="row">
                <div className="col-md-6 mb-3">
                    <div className="card shadow">
                        <div className="card-body text-center">
                            <h4 className="text-success">
                                {stats.totalPrimes?.toLocaleString()} Ar
                            </h4>
                            <p className="text-muted">
                                💵 Total des Primes
                            </p>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 mb-3">
                    <div className="card shadow">
                        <div className="card-body text-center">
                            <h4 className="text-primary">
                                {stats.totalPaiements?.toLocaleString()} Ar
                            </h4>
                            <p className="text-muted">
                                💳 Total des Paiements
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;