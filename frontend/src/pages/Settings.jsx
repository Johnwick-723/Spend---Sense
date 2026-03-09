import React, { useState, useContext } from 'react';
import axios from 'axios';
import { LogOut, User, Moon, Sun } from 'lucide-react';
import { CurrencyContext } from '../context/CurrencyContext';

const Settings = ({ theme, toggleTheme, onLogout }) => {
    const user = JSON.parse(localStorage.getItem('user')) || { username: 'giri', email: 'giri@gmail.com' };
    const { currency, setCurrency } = useContext(CurrencyContext);

    const [feedback, setFeedback] = useState({ name: user.username, email: user.email, message: '' });
    const [feedbackStatus, setFeedbackStatus] = useState('');

    const handleCurrencyChange = (e) => {
        setCurrency(e.target.value);
    };

    const handleFeedbackChange = (e) => {
        setFeedback({ ...feedback, [e.target.name]: e.target.value });
    };

    const submitFeedback = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/feedbacks', feedback);
            setFeedbackStatus('Feedback submitted successfully!');
            setFeedback({ ...feedback, message: '' });
            setTimeout(() => setFeedbackStatus(''), 3000);
        } catch (err) {
            setFeedbackStatus('Failed to submit feedback.');
            setTimeout(() => setFeedbackStatus(''), 3000);
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h1>Settings</h1>

            <div className="grid grid-cols-2">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.5rem', fontWeight: 'bold' }}>
                                <User />
                            </div>
                            <div>
                                <h2 style={{ marginBottom: '0.2rem' }}>{user.username}</h2>
                                <p style={{ color: 'var(--text-gray)' }}>{user.email}</p>
                            </div>
                        </div>

                        <div style={{ marginTop: '1.5rem' }}>
                            <h3>Preferences</h3>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0', borderBottom: '1px solid var(--border)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    {theme === 'dark' ? <Moon size={20} color="var(--primary)" /> : <Sun size={20} color="var(--primary)" />}
                                    <span>Dark/Light Theme</span>
                                </div>
                                <button className="btn" style={{ border: '1px solid var(--border)' }} onClick={toggleTheme}>
                                    Toggle Theme
                                </button>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0', borderBottom: '1px solid var(--border)' }}>
                                <span>Currency</span>
                                <select className="form-control" style={{ width: 'auto' }} value={currency} onChange={handleCurrencyChange}>
                                    <option value="₹">INR (₹)</option>
                                    <option value="$">USD ($)</option>
                                    <option value="€">EUR (€)</option>
                                    <option value="¥">JPY (¥)</option>
                                    <option value="£">GBP (£)</option>
                                    <option value="A$">AUD (A$)</option>
                                </select>
                            </div>
                        </div>

                        <div style={{ marginTop: '2rem' }}>
                            <button
                                className="btn btn-danger"
                                style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}
                                onClick={onLogout}
                            >
                                <LogOut size={20} /> Logout
                            </button>
                        </div>
                    </div>

                    <div className="card">
                        <h2>Help & Instructions</h2>
                        <div style={{ marginTop: '1rem', color: 'var(--text-gray)', lineHeight: '1.6' }}>
                            <p><strong>How to add transactions:</strong><br /> Go to the "Add Transaction" page from the sidebar. Fill in the required details like type, category, amount, and click Save.</p>
                            <p style={{ marginTop: '10px' }}><strong>How to set a budget:</strong><br /> Navigate to the "Budget" page. You can set an overall monthly budget limit and individual limits for tracking.</p>
                            <p style={{ marginTop: '10px' }}><strong>How to view reports:</strong><br /> Head over to the "Reports" page to see charts of your spending grouped by categories and a monthly breakdown.</p>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="card">
                        <h2>Submit Feedback</h2>
                        <p style={{ color: 'var(--text-gray)', marginBottom: '1rem' }}>We value your input. Let us know how we can improve!</p>
                        {feedbackStatus && <div style={{ marginBottom: '1rem', padding: '10px', background: feedbackStatus.includes('successfully') ? 'var(--accent)' : 'var(--danger)', color: 'white', borderRadius: '4px' }}>{feedbackStatus}</div>}
                        <form onSubmit={submitFeedback}>
                            <div className="form-group">
                                <label className="form-label">Name</label>
                                <input type="text" name="name" className="form-control" value={feedback.name} onChange={handleFeedbackChange} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Email</label>
                                <input type="email" name="email" className="form-control" value={feedback.email} onChange={handleFeedbackChange} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Message</label>
                                <textarea name="message" className="form-control" rows="5" value={feedback.message} onChange={handleFeedbackChange} required></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary">Send Feedback</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
