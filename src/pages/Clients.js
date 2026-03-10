import React, { useState, useEffect } from 'react';
import api from '../services/api';

function Clients() {
    const [clients, setClients] = useState([]);
    const [nom, setNom] = useState('');
    const [prenom, setPrenom] = useState('');
    const [email, setEmail] = useState('');
    const [telephone, setTelephone] = useState('');
    const [adresse, setAdresse] = useState('');

    useEffect(() => {
        loadClients();
    }, []);

   const loadClients = async () => {
    const response = await api.get('/clients');
    const data = Array.isArray(response.data) ? 
        response.data : [];
    setClients(data);
};

    const handleSubmit = async (e) => {
        e.preventDefault();
        await api.post('/clients', {
            nom, prenom, email, telephone, adresse
        });
        loadClients();
        setNom(''); setPrenom(''); setEmail('');
        setTelephone(''); setAdresse('');
    };

    return (
        <div className="container mt-4">
            <h2>👥 Gestion des Clients</h2>

            {/* Formulaire */}
            <div className="card mb-4">
                <div className="card-body">
                    <h5>Ajouter un client</h5>
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="col-md-6 mb-2">
                                <input className="form-control"
                                    placeholder="Nom"
                                    value={nom}
                                    onChange={e => setNom(e.target.value)}
                                />
                            </div>
                            <div className="col-md-6 mb-2">
                                <input className="form-control"
                                    placeholder="Prénom"
                                    value={prenom}
                                    onChange={e => setPrenom(e.target.value)}
                                />
                            </div>
                            <div className="col-md-6 mb-2">
                                <input className="form-control"
                                    placeholder="Email"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                />
                            </div>
                            <div className="col-md-6 mb-2">
                                <input className="form-control"
                                    placeholder="Téléphone"
                                    value={telephone}
                                    onChange={e => setTelephone(e.target.value)}
                                />
                            </div>
                            <div className="col-md-12 mb-2">
                                <input className="form-control"
                                    placeholder="Adresse"
                                    value={adresse}
                                    onChange={e => setAdresse(e.target.value)}
                                />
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
                        <th>ID</th>
                        <th>Nom</th>
                        <th>Prénom</th>
                        <th>Email</th>
                        <th>Téléphone</th>
                        <th>Adresse</th>
                    </tr>
                </thead>
                <tbody>
                    {clients.map(client => (
                        <tr key={client.id}>
                            <td>{client.id}</td>
                            <td>{client.nom}</td>
                            <td>{client.prenom}</td>
                            <td>{client.email}</td>
                            <td>{client.telephone}</td>
                            <td>{client.adresse}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Clients;