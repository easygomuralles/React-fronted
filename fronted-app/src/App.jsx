import { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import './App.css'; 
import miLogo from './assets/login_295128.png';
import imgcandado from './assets/candado.png';
import imguser from './assets/user.png';
import Home from './components/Home/home'; 

const ProtectedRoute = ({ element: Element, isAuthenticated }) => {
    if (!isAuthenticated) {
        return <Navigate to="/" replace />;
    }
    return Element;
};

function Login({ onLoginSuccess }) {
    const [user, setuser] = useState('');
    const [password, setPassword] = useState('');
    
    const navigate = useNavigate(); 
    
    const CORRECT_USER = 'simon';
    const CORRECT_PASSWORD = 'simon123';

    const handleSubmit = (e) => {
        e.preventDefault(); 

        if (user === CORRECT_USER && password === CORRECT_PASSWORD) {
            onLoginSuccess(); 
            navigate('/home'); 
            
            setuser('');
            setPassword('');
        } else {
            alert(' Error de Login: Usuario o Contraseña incorrectos.');
            console.log('Login Fallido con:', { user, password });
        }
    };

    return (
        <div className="login-container">
            
            <div className="login-welcome">
                <img src={miLogo} className="welcome-logo" alt="Logo de la Aplicación" /> 
                <h2>¡Bienvenido/a de vuelta!</h2>
                <p>Inicia sesion para poder ver la informacion de los equipos </p>
            </div>

            <div className="login-form-wrapper">
                <form className="login-form" onSubmit={handleSubmit}>
                <h1>Iniciar Sesión</h1>
                
                <div className="input-group">
                    <img 
                        src={imguser} 
                        alt="Icono de Usuario" 
                        className="icon icon-img" 
                    /> 
                    <input
                        type="text" 
                        placeholder="usuario"
                        value={user}
                        onChange={(e) => setuser(e.target.value)}
                        required
                    />
                </div>

                <div className="input-group">
                    <img 
                        src={imgcandado} 
                        alt="Icono de Contraseña" 
                        className="icon icon-img" 
                    /> 
                    <input
                        type="password"
                        placeholder="Contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button type="submit" className="login-button">
                    Acceder
                </button>
                
                <p className="forgot-password">
                    ¿Olvidaste tu contraseña? <a href="#">Recupérala aquí</a>
                </p>

                </form>
            </div>
        </div>
    );
}

function App() {

    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const handleLogin = () => {
        setIsAuthenticated(true);
    };

    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<Login onLoginSuccess={handleLogin} />} /> 

                <Route 
                    path="/home" 
                    element={<ProtectedRoute element={<Home />} isAuthenticated={isAuthenticated} />} 
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;