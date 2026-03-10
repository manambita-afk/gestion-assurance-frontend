import React, { useState, useEffect } from 'react';
import api from '../services/api';

function Contrats() {
    const [contrats, setContrats] = useState([]);
    const [clients, setClients] = useState([]);
    const [numero, setNumero] = useState('');
    const [type, setType] = useState('');
    const [dateDebut, setDateDebut] = useState('');
    const [dateFin, setDateFin] = useState('');
    const [prime, setPrime] = useState('');
    const [statut, setStatut] = useState('ACTIF');
    const [clientId, setClientId] = useState('');

    useEffect(() => {
        loadContrats();
        loadClients();
    }, []);

    const loadContrats = async () => {
    const response = await api.get('/contrats');
    const data = Array.isArray(response.data) ? 
        response.data : [];
    setContrats(data);
};

    const loadClients = async () => {
        const response = await api.get('/clients');
        setClients(response.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await api.post('/contrats', {
            numero, type, dateDebut, dateFin,
            prime, statut,
            client: { id: clientId }
        });
        loadContrats();
        setNumero(''); setType(''); setDateDebut('');
        setDateFin(''); setPrime(''); setClientId('');
    };

    return (
        <div className="container mt-4">
            <h2>📋 Gestion des Contrats</h2>

            {/* Formulaire */}
            <div className="card mb-4">
                <div className="card-body">
                    <h5>Ajouter un contrat</h5>
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="col-md-6 mb-2">
                                <input className="form-control"
                                    placeholder="Numéro"
                                    value={numero}
                                    onChange={e => setNumero(e.target.value)}
                                />
                            </div>
                            <div className="col-md-6 mb-2">
                                <input className="form-control"
                                    placeholder="Type"
                                    value={type}
                                    onChange={e => setType(e.target.value)}
                                />
                            </div>
                            <div className="col-md-6 mb-2">
                                <input className="form-control"
                                    type="date"
                                    placeholder="Date début"
                                    value={dateDebut}
                                    onChange={e => setDateDebut(e.target.value)}
                                />
                            </div>
                            <div className="col-md-6 mb-2">
                                <input className="form-control"
                                    type="date"
                                    placeholder="Date fin"
                                    value={dateFin}
                                    onChange={e => setDateFin(e.target.value)}
                                />
                            </div>
                            <div className="col-md-6 mb-2">
                                <input className="form-control"
                                    placeholder="Prime"
                                    type="number"
                                    value={prime}
                                    onChange={e => setPrime(e.target.value)}
                                />
                            </div>
                            <div className="col-md-6 mb-2">
                                <select className="form-control"
                                    value={statut}
                                    onChange={e => setStatut(e.target.value)}>
                                    <option value="ACTIF">ACTIF</option>
                                    <option value="INACTIF">INACTIF</option>
                                    <option value="EXPIRE">EXPIRÉ</option>
                                </select>
                            </div>
                            <div className="col-md-12 mb-2">
                                <select className="form-control"
                                    value={clientId}
                                    onChange={e => setClientId(e.target.value)}>
                                    <option value="">
                                        -- Sélectionnez un client --
                                    </option>
                                    {clients.map(client => (
                                        <option key={client.id} 
                                            value={client.id}>
                                            {client.nom} {client.prenom}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <button type="submit"
                            className="btn btn-success">
                            ➕ Ajouter
                        </button>
                    </form>
                </div>
            </div>

            {/* Table */}
            <table className="table table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>Numéro</th>
                        <th>Type</th>
                        <th>Date Début</th>
                        <th>Date Fin</th>
                        <th>Prime</th>
                        <th>Statut</th>
                        <th>Client</th>
                    </tr>
                </thead>
                <tbody>
                    {contrats.map(contrat => (
                        <tr key={contrat.id}>
                            <td>{contrat.numero}</td>
                            <td>{contrat.type}</td>
                            <td>{contrat.dateDebut}</td>
                            <td>{contrat.dateFin}</td>
                            <td>{contrat.prime}</td>
                            <td>
                                <span className={`badge ${
                                    contrat.statut === 'ACTIF' ? 
                                    'bg-success' : 'bg-danger'}`}>
                                    {contrat.statut}
                                </span>
                            </td>
                            <td>{contrat.client?.nom} {contrat.client?.prenom}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Contrats;