import React, { useState, useEffect } from 'react';
import api from '../services/api';

function Sinistres() {
    const [sinistres, setSinistres] = useState([]);
    const [contrats, setContrats] = useState([]);
    const [numero, setNumero] = useState('');
    const [dateDeclaration, setDateDeclaration] = useState('');
    const [description, setDescription] = useState('');
    const [statut, setStatut] = useState('EN_COURS');
    const [montantReclame, setMontantReclame] = useState('');
    const [contratId, setContratId] = useState('');

    useEffect(() => {
        loadSinistres();
        loadContrats();
    }, []);

    const loadSinistres = async () => {
        const response = await api.get('/sinistres');
        const data = Array.isArray(response.data) ?
            response.data : [];
        setSinistres(data);
    };

    const loadContrats = async () => {
        const response = await api.get('/contrats');
        const data = Array.isArray(response.data) ?
            response.data : [];
        setContrats(data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await api.post('/sinistres', {
            numero, dateDeclaration, description,
            statut, montantReclame,
            contrat: { id: contratId }
        });
        loadSinistres();
        setNumero(''); setDateDeclaration('');
        setDescription(''); setMontantReclame('');
        setContratId('');
    };

    return (
        <div className="container mt-4">
            <h2>⚠️ Gestion des Sinistres</h2>

            {/* Formulaire */}
            <div className="card mb-4">
                <div className="card-body">
                    <h5>Déclarer un sinistre</h5>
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
                                    type="date"
                                    placeholder="Date déclaration"
                                    value={dateDeclaration}
                                    onChange={e => setDateDeclaration(e.target.value)}
                                />
                            </div>
                            <div className="col-md-12 mb-2">
                                <textarea className="form-control"
                                    placeholder="Description"
                                    value={description}
                                    onChange={e => setDescription(e.target.value)}
                                />
                            </div>
                            <div className="col-md-6 mb-2">
                                <select className="form-control"
                                    value={statut}
                                    onChange={e => setStatut(e.target.value)}>
                                    <option value="EN_COURS">EN COURS</option>
                                    <option value="TRAITE">TRAITÉ</option>
                                    <option value="REJETE">REJETÉ</option>
                                </select>
                            </div>
                            <div className="col-md-6 mb-2">
                                <input className="form-control"
                                    type="number"
                                    placeholder="Montant réclamé"
                                    value={montantReclame}
                                    onChange={e => setMontantReclame(e.target.value)}
                                />
                            </div>
                            <div className="col-md-12 mb-2">
                                <select className="form-control"
                                    value={contratId}
                                    onChange={e => setContratId(e.target.value)}>
                                    <option value="">
                                        -- Sélectionnez un contrat --
                                    </option>
                                    {contrats.map(contrat => (
                                        <option key={contrat.id}
                                            value={contrat.id}>
                                            {contrat.numero} - {contrat.type}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <button type="submit"
                            className="btn btn-warning">
                            ➕ Déclarer
                        </button>
                    </form>
                </div>
            </div>

            {/* Table */}
            <table className="table table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>Numéro</th>
                        <th>Date</th>
                        <th>Description</th>
                        <th>Statut</th>
                        <th>Montant Réclamé</th>
                        <th>Contrat</th>
                    </tr>
                </thead>
                <tbody>
                    {sinistres.map(sinistre => (
                        <tr key={sinistre.id}>
                            <td>{sinistre.numero}</td>
                            <td>{sinistre.dateDeclaration}</td>
                            <td>{sinistre.description}</td>
                            <td>
                                <span className={`badge ${
                                    sinistre.statut === 'EN_COURS' ?
                                    'bg-warning' :
                                    sinistre.statut === 'TRAITE' ?
                                    'bg-success' : 'bg-danger'}`}>
                                    {sinistre.statut}
                                </span>
                            </td>
                            <td>{sinistre.montantReclame}</td>
                            <td>{sinistre.contrat?.numero}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Sinistres;