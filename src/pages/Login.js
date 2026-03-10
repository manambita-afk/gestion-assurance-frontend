import React, { useState } from 'react';
import axios from 'axios';

function Login({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(
                'http://localhost:8080/api/auth/login',
                { username, password }
            );
            localStorage.setItem('token', response.data.token);
            onLogin();
        } catch (err) {
            setError('Identifiants incorrects !');
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-4">
                    <div className="card shadow">
                        <div className="card-body p-4">
                            <h2 className="text-center mb-4">
                                🔐 Connexion
                            </h2>
                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label>Nom d'utilisateur</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={username}
                                        onChange={e => 
                                            setUsername(e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label>Mot de passe</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        value={password}
                                        onChange={e => 
                                            setPassword(e.target.value)}
                                    />
                                </div>
                                <button 
                                    type="submit"
                                    className="btn btn-primary w-100"
                                    style={{direction: 'ltr', textAlign: 'center'}}>
                                    Se connecter
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;