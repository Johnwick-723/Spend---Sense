import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Layout
import MainLayout from './components/MainLayout';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AddTransaction from './pages/AddTransaction';
import TransactionsList from './pages/TransactionsList';
import Categories from './pages/Categories';
import Reports from './pages/Reports';
import Budget from './pages/Budget';
import Settings from './pages/Settings';
import CalendarView from './pages/CalendarView';
import Notes from './pages/Notes';

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        // Check local storage for auth stat and theme
        const user = localStorage.getItem('user');
        if (user) setIsAuthenticated(true);

        const savedTheme = localStorage.getItem('theme') || 'light';
        setTheme(savedTheme);
        document.documentElement.setAttribute('data-theme', savedTheme);
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
    };

    const handleLogin = (user) => {
        setIsAuthenticated(true);
        localStorage.setItem('user', JSON.stringify(user));
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        localStorage.removeItem('user');
    };

    // Protected Route Wrapper
    const ProtectedRoute = ({ children }) => {
        if (!isAuthenticated) return <Navigate to="/login" />;
        return <MainLayout toggleTheme={toggleTheme} theme={theme} onLogout={handleLogout}>{children}</MainLayout>;
    };

    return (
        <Router>
            <Routes>
                <Route path="/login" element={isAuthenticated ? <Navigate to="/" /> : <Login onLogin={handleLogin} />} />

                {/* Protected Routes */}
                <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/add-transaction" element={<ProtectedRoute><AddTransaction /></ProtectedRoute>} />
                <Route path="/transactions" element={<ProtectedRoute><TransactionsList /></ProtectedRoute>} />
                <Route path="/categories" element={<ProtectedRoute><Categories /></ProtectedRoute>} />
                <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
                <Route path="/budget" element={<ProtectedRoute><Budget /></ProtectedRoute>} />
                <Route path="/calendar" element={<ProtectedRoute><CalendarView /></ProtectedRoute>} />
                <Route path="/notes" element={<ProtectedRoute><Notes /></ProtectedRoute>} />
                <Route path="/settings" element={<ProtectedRoute><Settings theme={theme} toggleTheme={toggleTheme} onLogout={handleLogout} /></ProtectedRoute>} />
            </Routes>
        </Router>
    );
}

export default App;
