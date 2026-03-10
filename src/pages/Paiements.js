import React, { useState, useEffect } from 'react';
import api from '../services/api';

function Paiements() {
    const [paiements, setPaiements] = useState([]);
    const [contrats, setContrats] = useState([]);
    const [montant, setMontant] = useState('');
    const [datePaiement, setDatePaiement] = useState('');
    const [modePaiement, setModePaiement] = useState('VIREMENT');
    const [reference, setReference] = useState('');
    const [statut, setStatut] = useState('PAYE');
    const [contratId, setContratId] = useState('');

    useEffect(() => {
        loadPaiements();
        loadContrats();
    }, []);

    const loadPaiements = async () => {
        const response = await api.get('/paiements');
        const data = Array.isArray(response.data) ?
            response.data : [];
        setPaiements(data);
    };

    const loadContrats = async () => {
        const response = await api.get('/contrats');
        const data = Array.isArray(response.data) ?
            response.data : [];
        setContrats(data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await api.post('/paiements', {
            montant, datePaiement, modePaiement,
            reference, statut,
            contrat: { id: contratId }
        });
        loadPaiements();
        setMontant(''); setDatePaiement('');
        setReference(''); setContratId('');
    };

    return (
        <div className="container mt-4">
            <h2>💰 Gestion des Paiements</h2>

            {/* Formulaire */}
            <div className="card mb-4">
                <div className="card-body">
                    <h5>Ajouter un paiement</h5>
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="col-md-6 mb-2">
                                <input className="form-control"
                                    type="number"
                                    placeholder="Montant"
                                    value={montant}
                                    onChange={e => setMontant(e.target.value)}
                                />
                            </div>
                            <div className="col-md-6 mb-2">
                                <input className="form-control"
                                    type="date"
                                    value={datePaiement}
                                    onChange={e => setDatePaiement(e.target.value)}
                                />
                            </div>
                            <div className="col-md-6 mb-2">
                                <select className="form-control"
                                    value={modePaiement}
                                    onChange={e => setModePaiement(e.target.value)}>
                                    <option value="VIREMENT">VIREMENT</option>
                                    <option value="ESPECE">ESPÈCE</option>
                                    <option value="CHEQUE">CHÈQUE</option>
                                    <option value="MOBILE">MOBILE</option>
                                </select>
                            </div>
                            <div className="col-md-6 mb-2">
                                <input className="form-control"
                                    placeholder="Référence"
                                    value={reference}
                                    onChange={e => setReference(e.target.value)}
                                />
                            </div>
                            <div className="col-md-6 mb-2">
                                <select className="form-control"
                                    value={statut}
                                    onChange={e => setStatut(e.target.value)}>
                                    <option value="PAYE">PAYÉ</option>
                                    <option value="EN_ATTENTE">EN ATTENTE</option>
                                    <option value="ANNULE">ANNULÉ</option>
                                </select>
                            </div>
                            <div className="col-md-6 mb-2">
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
                        <th>Référence</th>
                        <th>Montant</th>
                        <th>Date</th>
                        <th>Mode</th>
                        <th>Statut</th>
                        <th>Contrat</th>
                    </tr>
                </thead>
                <tbody>
                    {paiements.map(paiement => (
                        <tr key={paiement.id}>
                            <td>{paiement.reference}</td>
                            <td>{paiement.montant}</td>
                            <td>{paiement.datePaiement}</td>
                            <td>{paiement.modePaiement}</td>
                            <td>
                                <span className={`badge ${
                                    paiement.statut === 'PAYE' ?
                                    'bg-success' :
                                    paiement.statut === 'EN_ATTENTE' ?
                                    'bg-warning' : 'bg-danger'}`}>
                                    {paiement.statut}
                                </span>
                            </td>
                            <td>{paiement.contrat?.numero}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Paiements;