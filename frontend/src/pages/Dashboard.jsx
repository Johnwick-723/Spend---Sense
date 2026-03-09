import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { CurrencyContext } from '../context/CurrencyContext';

const Dashboard = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const { currency } = useContext(CurrencyContext);
    const navigate = useNavigate();

    useEffect(() => {
        fetchTransactions();
    }, []);

    const fetchTransactions = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/transactions');
            setTransactions(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const totalIncome = transactions.filter(t => t.type === 'Income').reduce((acc, curr) => acc + curr.amount, 0);
    const totalExpense = transactions.filter(t => t.type === 'Expense').reduce((acc, curr) => acc + curr.amount, 0);
    const balance = totalIncome - totalExpense;

    // Monthly summary
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const monthlyTransactions = transactions.filter(t => {
        const d = new Date(t.date);
        return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    const monthlyIncome = monthlyTransactions.filter(t => t.type === 'Income').reduce((acc, curr) => acc + curr.amount, 0);
    const monthlyExpense = monthlyTransactions.filter(t => t.type === 'Expense').reduce((acc, curr) => acc + curr.amount, 0);

    return (
        <div>
            <h1>Dashboard Overview</h1>

            {loading ? (
                <p>Loading summary...</p>
            ) : (
                <>
                    <div className="grid grid-cols-4">
                        <div className="card" style={{ borderLeft: '4px solid var(--primary)' }}>
                            <h3>Total Balance</h3>
                            <h2 style={{ fontSize: '2rem', marginTop: '0.5rem' }}>{currency}{balance.toFixed(2)}</h2>
                        </div>
                        <div className="card" style={{ borderLeft: '4px solid var(--accent)' }}>
                            <h3>Total Income</h3>
                            <h2 style={{ fontSize: '2rem', marginTop: '0.5rem', color: 'var(--accent)' }}>{currency}{totalIncome.toFixed(2)}</h2>
                        </div>
                        <div className="card" style={{ borderLeft: '4px solid var(--danger)' }}>
                            <h3>Total Expense</h3>
                            <h2 style={{ fontSize: '2rem', marginTop: '0.5rem', color: 'var(--danger)' }}>{currency}{totalExpense.toFixed(2)}</h2>
                        </div>
                        <div className="card" style={{ borderLeft: '4px solid var(--secondary)' }}>
                            <h3>Monthly Expense</h3>
                            <h2 style={{ fontSize: '2rem', marginTop: '0.5rem' }}>{currency}{monthlyExpense.toFixed(2)}</h2>
                        </div>
                    </div>

                    <div className="card" style={{ marginTop: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <h2>Recent Transactions</h2>
                            <button className="btn btn-primary" onClick={() => navigate('/add-transaction')}>+ Quick Add</button>
                        </div>

                        <div className="table-container">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Title</th>
                                        <th>Category</th>
                                        <th>Account</th>
                                        <th>Amount</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {transactions.slice(0, 5).map((t) => (
                                        <tr key={t._id}>
                                            <td>{new Date(t.date).toLocaleDateString()}</td>
                                            <td>{t.title}</td>
                                            <td>{t.category}</td>
                                            <td>{t.account}</td>
                                            <td style={{ color: t.type === 'Income' ? 'var(--accent)' : 'var(--danger)', fontWeight: '600' }}>
                                                {t.type === 'Income' ? '+' : '-'}{currency}{t.amount.toFixed(2)}
                                            </td>
                                        </tr>
                                    ))}
                                    {transactions.length === 0 && (
                                        <tr>
                                            <td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>No transactions found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default Dashboard;
