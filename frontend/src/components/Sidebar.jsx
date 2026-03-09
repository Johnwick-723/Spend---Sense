import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, List, Tags, PieChart, Target, Settings as SettingsIcon, Calendar, FileText } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
        { name: 'Add Transaction', path: '/add-transaction', icon: <PlusCircle size={20} /> },
        { name: 'Transactions', path: '/transactions', icon: <List size={20} /> },
        { name: 'Categories', path: '/categories', icon: <Tags size={20} /> },
        { name: 'Reports', path: '/reports', icon: <PieChart size={20} /> },
        { name: 'Calendar', path: '/calendar', icon: <Calendar size={20} /> },
        { name: 'Notes', path: '/notes', icon: <FileText size={20} /> },
        { name: 'Budget', path: '/budget', icon: <Target size={20} /> },
        { name: 'Settings', path: '/settings', icon: <SettingsIcon size={20} /> },
    ];

    return (
        <div style={{
            width: '250px',
            backgroundColor: 'var(--card)',
            borderRight: '1px solid var(--border)',
            position: 'fixed',
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            padding: '1.5rem 1rem'
        }}>
            <h2 style={{ color: 'var(--primary)', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <PieChart /> SpendSense
            </h2>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '0.75rem 1rem',
                            borderRadius: '8px',
                            color: isActive ? 'var(--primary)' : 'var(--text-gray)',
                            backgroundColor: isActive ? 'var(--primary-hover)' : 'transparent',
                            textDecoration: 'none',
                            fontWeight: isActive ? '600' : '500',
                            opacity: isActive ? '1' : '',
                            background: isActive ? 'rgba(30, 58, 138, 0.1)' : 'transparent'
                        })}
                    >
                        {item.icon}
                        {item.name}
                    </NavLink>
                ))}
            </nav>
        </div>
    );
};

export default Sidebar;
