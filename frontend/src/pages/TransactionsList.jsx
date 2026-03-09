import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Edit2, Trash2, Search, Filter } from 'lucide-react';
import { CurrencyContext } from '../context/CurrencyContext';

const TransactionsList = () => {
    const [transactions, setTransactions] = useState([]);
    const [search, setSearch] = useState('');
    const [filterType, setFilterType] = useState('All');
    const [filterCategory, setFilterCategory] = useState('All');
    const [categories, setCategories] = useState([]);
    const { currency } = useContext(CurrencyContext);
    const navigate = useNavigate();

    useEffect(() => {
        fetchTransactions();
        fetchCategories();
    }, []);

    const fetchTransactions = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/transactions');
            setTransactions(data);
        } catch (err) {
            console.error('Failed to fetch transactions', err);
        }
    };

    const fetchCategories = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/categories');
            setCategories(data);
        } catch (err) {
            console.error('Failed to fetch categories');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this transaction?')) {
            try {
                await axios.delete(`http://localhost:5000/api/transactions/${id}`);
                fetchTransactions();
            } catch (err) {
                alert('Failed to delete');
            }
        }
    };

    const handleEdit = (transaction) => {
        navigate('/add-transaction', { state: { transaction } });
    };

    const exportCSV = () => {
        const csvContent = "data:text/csv;charset=utf-8,"
            + "Date,Title,Category,Account,Type,Amount\n"
            + transactions.map(t => `${new Date(t.date).toLocaleDateString()},"${t.title}",${t.category},${t.account},${t.type},${t.amount}`).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "transactions.csv");
        document.body.appendChild(link);
        link.click();
    };

    const filtered = transactions.filter(t => {
        const matchSearch = t.title.toLowerCase().includes(search.toLowerCase());
        const matchType = filterType === 'All' || t.type === filterType;
        const matchCategory = filterCategory === 'All' || t.category === filterCategory;
        return matchSearch && matchType && matchCategory;
    });

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h1>Transactions History</h1>
                <button onClick={exportCSV} className="btn btn-primary" style={{ backgroundColor: 'var(--accent)' }}>Export CSV</button>
            </div>

            <div className="card">
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: '200px', display: 'flex', alignItems: 'center', background: 'var(--background)', borderRadius: '8px', padding: '0 10px', border: '1px solid var(--border)' }}>
                        <Search size={18} color="var(--text-gray)" />
                        <input
                            type="text"
                            placeholder="Search by title..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            style={{ border: 'none', background: 'transparent', width: '100%', padding: '10px', outline: 'none', color: 'var(--text-dark)' }}
                        />
                    </div>
                    <select className="form-control" style={{ width: 'auto' }} value={filterType} onChange={e => setFilterType(e.target.value)}>
                        <option value="All">All Types</option>
                        <option value="Income">Income</option>
                        <option value="Expense">Expense</option>
                    </select>
                    <select className="form-control" style={{ width: 'auto' }} value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
                        <option value="All">All Categories</option>
                        {categories.map(c => <option key={c._id} value={c.name}>{c.name}</option>)}
                    </select>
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
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length > 0 ? filtered.map(t => (
                                <tr key={t._id}>
                                    <td>{new Date(t.date).toLocaleDateString()}</td>
                                    <td style={{ fontWeight: '500' }}>{t.title}</td>
                                    <td><span style={{ background: 'var(--background)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.85rem' }}>{t.category}</span></td>
                                    <td>{t.account}</td>
                                    <td style={{ color: t.type === 'Income' ? 'var(--accent)' : 'var(--danger)', fontWeight: '600' }}>
                                        {t.type === 'Income' ? '+' : '-'}{currency}{t.amount.toFixed(2)}
                                    </td>
                                    <td>
                                        <button onClick={() => handleEdit(t)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', marginRight: '10px', color: 'var(--text-gray)' }} title="Edit"><Edit2 size={18} /></button>
                                        <button onClick={() => handleDelete(t._id)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--danger)' }} title="Delete"><Trash2 size={18} /></button>
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>No transactions found.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default TransactionsList;
