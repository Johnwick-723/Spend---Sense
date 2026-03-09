import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Edit2, Trash2, PlusCircle } from 'lucide-react';

const Notes = () => {
    const [notes, setNotes] = useState([]);
    const [formData, setFormData] = useState({ title: '', description: '', date: new Date().toISOString().split('T')[0] });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/notes');
            setNotes(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await axios.put(`http://localhost:5000/api/notes/${editingId}`, formData);
            } else {
                await axios.post('http://localhost:5000/api/notes', formData);
            }
            setFormData({ title: '', description: '', date: new Date().toISOString().split('T')[0] });
            setEditingId(null);
            fetchNotes();
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (note) => {
        setFormData({
            title: note.title,
            description: note.description,
            date: new Date(note.date).toISOString().split('T')[0]
        });
        setEditingId(note._id);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this note?')) {
            try {
                await axios.delete(`http://localhost:5000/api/notes/${id}`);
                fetchNotes();
            } catch (err) {
                console.error(err);
            }
        }
    };

    const cancelEdit = () => {
        setFormData({ title: '', description: '', date: new Date().toISOString().split('T')[0] });
        setEditingId(null);
    };

    return (
        <div>
            <h1>Notes</h1>
            <div className="grid grid-cols-2">
                <div className="card" style={{ alignSelf: 'start' }}>
                    <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {editingId ? 'Edit Note' : <><PlusCircle size={20} /> Add Note</>}
                    </h2>
                    <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
                        <div className="form-group">
                            <label className="form-label">Title</label>
                            <input type="text" name="title" className="form-control" value={formData.title} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Date</label>
                            <input type="date" name="date" className="form-control" value={formData.date} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Description</label>
                            <textarea name="description" className="form-control" rows="4" value={formData.description} onChange={handleChange} required></textarea>
                        </div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>{editingId ? 'Update Note' : 'Save Note'}</button>
                            {editingId && <button type="button" className="btn" onClick={cancelEdit} style={{ border: '1px solid var(--border)' }}>Cancel</button>}
                        </div>
                    </form>
                </div>

                <div>
                    {notes.length > 0 ? notes.map(n => (
                        <div key={n._id} className="card" style={{ marginBottom: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div>
                                    <h3 style={{ margin: '0 0 5px 0', color: 'var(--text-dark)', fontWeight: '600' }}>{n.title}</h3>
                                    <small style={{ color: 'var(--text-gray)' }}>{new Date(n.date).toLocaleDateString()}</small>
                                </div>
                                <div>
                                    <button onClick={() => handleEdit(n)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', marginRight: '10px', color: 'var(--text-gray)' }} title="Edit"><Edit2 size={18} /></button>
                                    <button onClick={() => handleDelete(n._id)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--danger)' }} title="Delete"><Trash2 size={18} /></button>
                                </div>
                            </div>
                            <p style={{ marginTop: '10px', whiteSpace: 'pre-wrap', color: 'var(--text-dark)' }}>{n.description}</p>
                        </div>
                    )) : (
                        <p style={{ color: 'var(--text-gray)' }}>No notes found. Create one!</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Notes;
