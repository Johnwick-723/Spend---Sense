import React from 'react';
import Sidebar from './Sidebar';

const MainLayout = ({ children, toggleTheme, theme, onLogout }) => {
    return (
        <div className="app-container">
            <Sidebar />
            <div className="main-content">
                <header style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
                    {/* Top nav logic if needed can go here, like user icon */}
                </header>
                {children}
            </div>
        </div>
    );
};

export default MainLayout;
