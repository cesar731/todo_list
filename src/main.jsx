// src/main.jsx
import './index.css'; 
import ReactDOM from 'react-dom/client';
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import PrivateRouter from './components/PrivateRouter.jsx'; // Componente para proteger rutas
import Login from './pages/login.jsx'; // Página de login
import App from './App.jsx'; // Página de tareas

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Ruta de login */}
          <Route path="/login" element={<Login />} />

          {/* Ruta protegida que requiere autenticación */}
          <Route
            path="/TasksPage"  // Ruta de la página de tareas
            element={
              <PrivateRouter>
                <App />
              </PrivateRouter>
            }
          />

          {/* Ruta comodín que redirige a la página de login si la ruta no es válida */}
          <Route path="*" element={<Login />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
