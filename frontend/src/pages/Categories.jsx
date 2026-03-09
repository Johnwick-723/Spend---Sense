import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PlusCircle } from 'lucide-react';

const Categories = () => {
    const [categories, setCategories] = useState([]);
    const [name, setName] = useState('');
    const [type, setType] = useState('Expense');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/categories');
            setCategories(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleAddCategory = async (e) => {
        e.preventDefault();
        if (!name.trim()) return;

        try {
            const { data } = await axios.post('http://localhost:5000/api/categories', { name, type, color: type === 'Expense' ? '#F43F5E' : '#10B981' });
            setCategories([...categories, data]);
            setName('');
            setSuccess('Category added successfully!');
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError('Failed to add category');
            setTimeout(() => setError(''), 3000);
        }
    };

    return (
        <div>
            <h1>Categories Management</h1>

            <div className="grid grid-cols-2">
                <div className="card">
                    <h2>Add New Category</h2>
                    {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}
                    {success && <div style={{ color: 'var(--accent)', marginBottom: '1rem' }}>{success}</div>}
                    <form onSubmit={handleAddCategory}>
                        <div className="form-group">
                            <label className="form-label">Category Name</label>
                            <input type="text" className="form-control" value={name} onChange={e => setName(e.target.value)} placeholder="e.g., Subscriptions" required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Type</label>
                            <select className="form-control" value={type} onChange={e => setType(e.target.value)}>
                                <option value="Expense">Expense</option>
                                <option value="Income">Income</option>
                            </select>
                        </div>
                        <button className="btn btn-primary" style={{ width: '100%', display: 'flex', gap: '8px' }}><PlusCircle size={18} /> Add Category</button>
                    </form>
                </div>

                <div className="card">
                    <h2>Existing Categories</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                        {categories.map(c => (
                            <div key={c._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 15px', backgroundColor: 'var(--background)', borderRadius: '8px', borderLeft: `4px solid ${c.color || 'var(--primary)'}` }}>
                                <span style={{ fontWeight: '500' }}>{c.name}</span>
                                <span style={{ fontSize: '0.85rem', color: 'var(--text-gray)', backgroundColor: 'var(--card)', padding: '2px 8px', borderRadius: '12px' }}>{c.type}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Categories;
