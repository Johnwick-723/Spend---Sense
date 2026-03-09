import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';

const AddTransaction = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const editingTransaction = location.state?.transaction || null;

    const [formData, setFormData] = useState({
        title: editingTransaction?.title || '',
        amount: editingTransaction?.amount || '',
        category: editingTransaction?.category || '',
        date: editingTransaction?.date ? new Date(editingTransaction.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        type: editingTransaction?.type || 'Expense',
        notes: editingTransaction?.notes || '',
        account: editingTransaction?.account || 'Cash'
    });

    const [categories, setCategories] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/categories');
            setCategories(data);
            if (data.length > 0 && !editingTransaction) {
                setFormData(prev => ({ ...prev, category: data.find(c => c.type === 'Expense')?.name || data[0].name }));
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Automatically switch default category when type changes, if categories loaded
        if (name === 'type') {
            const matchingCat = categories.find(c => c.type === value);
            if (matchingCat) {
                setFormData(prev => ({ ...prev, type: value, category: matchingCat.name }));
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.amount || formData.amount <= 0) {
            setError('Amount must be greater than zero');
            return;
        }

        try {
            if (editingTransaction) {
                await axios.put(`http://localhost:5000/api/transactions/${editingTransaction._id}`, formData);
            } else {
                await axios.post('http://localhost:5000/api/transactions', formData);
            }
            navigate('/transactions');
        } catch (err) {
            setError(err.response?.data?.message || 'Error saving transaction');
        }
    };

    const filteredCategories = categories.filter(c => c.type === formData.type);

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h1>{editingTransaction ? 'Edit Transaction' : 'Add Transaction'}</h1>

            <div className="card">
                {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2">
                        <div className="form-group">
                            <label className="form-label">Type</label>
                            <select name="type" className="form-control" value={formData.type} onChange={handleChange}>
                                <option value="Expense">Expense</option>
                                <option value="Income">Income</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Date</label>
                            <input type="date" name="date" className="form-control" value={formData.date} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Title</label>
                        <input type="text" name="title" className="form-control" placeholder="E.g., Salary, Groceries" value={formData.title} onChange={handleChange} required />
                    </div>

                    <div className="grid grid-cols-2">
                        <div className="form-group">
                            <label className="form-label">Amount</label>
                            <input type="number" step="0.01" name="amount" className="form-control" placeholder="0.00" value={formData.amount} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Account</label>
                            <select name="account" className="form-control" value={formData.account} onChange={handleChange}>
                                <option value="Cash">Cash</option>
                                <option value="Bank">Bank</option>
                                <option value="Wallet">Wallet</option>
                                <option value="UPI">UPI</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Category</label>
                        <select name="category" className="form-control" value={formData.category} onChange={handleChange} required>
                            {filteredCategories.length > 0 ? filteredCategories.map(c => (
                                <option key={c._id} value={c.name}>{c.name}</option>
                            )) : (
                                <option value="Other">Other</option>
                            )}
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Notes</label>
                        <textarea name="notes" className="form-control" placeholder="Additional notes..." rows="3" value={formData.notes} onChange={handleChange}></textarea>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                        <button type="submit" className="btn btn-primary">{editingTransaction ? 'Update' : 'Save'} Transaction</button>
                        <button type="button" className="btn" onClick={() => navigate(-1)} style={{ border: '1px solid var(--border)' }}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddTransaction;
