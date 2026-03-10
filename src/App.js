import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import Contrats from './pages/Contrats';
import Sinistres from './pages/Sinistres';
import Paiements from './pages/Paiements';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(
        !!localStorage.getItem('token')
    );

    const handleLogin = () => setIsLoggedIn(true);

    const handleLogout = () => {
        localStorage.removeItem('token');
        setIsLoggedIn(false);
    };

    return (
        <BrowserRouter>
            {isLoggedIn && (
                <nav className="navbar navbar-dark bg-primary px-3">
                    <span className="navbar-brand">
                        🛡️ Gestion Assurance
                    </span>
                    <div>
                        <Link to="/dashboard" 
                            className="btn btn-light btn-sm me-2">
                            📊 Dashboard
                        </Link>
                        <Link to="/clients" 
                            className="btn btn-light btn-sm me-2">
                            👥 Clients
                        </Link>
                        <Link to="/contrats" 
                            className="btn btn-light btn-sm me-2">
                            📋 Contrats
                        </Link>
                        <Link to="/sinistres" 
                            className="btn btn-light btn-sm me-2">
                            ⚠️ Sinistres
                        </Link>
                        <Link to="/paiements" 
                            className="btn btn-light btn-sm me-2">
                            💰 Paiements
                        </Link>
                        <button 
                            onClick={handleLogout}
                            className="btn btn-danger btn-sm">
                            🚪 Déconnexion
                        </button>
                    </div>
                </nav>
            )}
            <Routes>
                <Route path="/login" element={
                    isLoggedIn ? 
                        <Navigate to="/dashboard" /> : 
                        <Login onLogin={handleLogin} />
                } />
                <Route path="/dashboard" element={
                    isLoggedIn ? 
                        <Dashboard /> : 
                        <Navigate to="/login" />
                } />
                <Route path="/clients" element={
                    isLoggedIn ? 
                        <Clients /> : 
                        <Navigate to="/login" />
                } />
                <Route path="/contrats" element={
                    isLoggedIn ? 
                        <Contrats /> : 
                        <Navigate to="/login" />
                } />
                <Route path="/sinistres" element={
                    isLoggedIn ? 
                        <Sinistres /> : 
                        <Navigate to="/login" />
                } />
                <Route path="/paiements" element={
                    isLoggedIn ? 
                        <Paiements /> : 
                        <Navigate to="/login" />
                } />
                <Route path="*" element={
                    <Navigate to={isLoggedIn ? 
                        "/dashboard" : "/login"} />
                } />
            </Routes>
        </BrowserRouter>
    );
}

export default App;