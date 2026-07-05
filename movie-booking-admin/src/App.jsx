import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Categories from './pages/Categories';
import Movies from './pages/Movies';
import Showtimes from './pages/Showtimes';
import Bookings from './pages/Bookings';
import Sidebar from './components/Sidebar';
import { firebaseService } from './services/firebase';

const PrivateLayout = ({ children, user, onLogout }) => {
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex min-h-screen bg-slate-900 text-slate-100">
      <Sidebar onLogout={onLogout} user={user} />
      <main className="flex-1 p-8 ml-64 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = firebaseService.getStoredUser();
    if (storedUser) {
      setUser(storedUser);
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    firebaseService.logout();
    setUser(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950 text-blue-500">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={user ? <Navigate to="/movies" replace /> : <Login onLogin={handleLogin} />} 
        />
        <Route 
          path="/categories" 
          element={
            <PrivateLayout user={user} onLogout={handleLogout}>
              <Categories />
            </PrivateLayout>
          } 
        />
        <Route 
          path="/movies" 
          element={
            <PrivateLayout user={user} onLogout={handleLogout}>
              <Movies />
            </PrivateLayout>
          } 
        />
        <Route 
          path="/showtimes" 
          element={
            <PrivateLayout user={user} onLogout={handleLogout}>
              <Showtimes />
            </PrivateLayout>
          } 
        />
        <Route 
          path="/bookings" 
          element={
            <PrivateLayout user={user} onLogout={handleLogout}>
              <Bookings />
            </PrivateLayout>
          } 
        />
        <Route path="*" element={<Navigate to={user ? "/movies" : "/login"} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
