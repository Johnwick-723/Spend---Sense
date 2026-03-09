import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { CurrencyContext } from '../context/CurrencyContext';

const Budget = () => {
    const [budgetLimit, setBudgetLimit] = useState(() => {
        return localStorage.getItem('monthlyBudget') || 5000;
    });
    const [expenses, setExpenses] = useState([]);
    const [categories, setCategories] = useState([]);
    const { currency } = useContext(CurrencyContext);

    // Simple fake category budget mapping using localStorage for simplicity
    const [categoryBudgets, setCategoryBudgets] = useState(() => {
        return JSON.parse(localStorage.getItem('categoryBudgets') || '{}');
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [resTx, resCat] = await Promise.all([
                axios.get('http://localhost:5000/api/transactions'),
                axios.get('http://localhost:5000/api/categories')
            ]);
            const currentMonth = new Date().getMonth();
            const currentYear = new Date().getFullYear();

            const monthlyExp = resTx.data.filter(t => {
                const d = new Date(t.date);
                return t.type === 'Expense' && d.getMonth() === currentMonth && d.getFullYear() === currentYear;
            });

            setExpenses(monthlyExp);
            setCategories(resCat.data.filter(c => c.type === 'Expense'));
        } catch (err) {
            console.error(err);
        }
    };

    const handleUpdateBudget = (e) => {
        e.preventDefault();
        localStorage.setItem('monthlyBudget', budgetLimit);
        alert('Overall budget updated!');
    };

    const handleCategoryBudgetChange = (catName, value) => {
        const updated = { ...categoryBudgets, [catName]: value };
        setCategoryBudgets(updated);
        localStorage.setItem('categoryBudgets', JSON.stringify(updated));
    };

    const totalMonthlyExpense = expenses.reduce((sum, t) => sum + t.amount, 0);
    const progressPercent = Math.min((totalMonthlyExpense / budgetLimit) * 100, 100);

    // Group expenses by category
    const expensesByCat = expenses.reduce((acc, curr) => {
        acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
        return acc;
    }, {});

    return (
        <div>
            <h1>Budget Manager</h1>

            <div className="card">
                <h2>Overall Monthly Budget</h2>
                <div style={{ marginTop: '1.5rem', marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontWeight: '500' }}>
                        <span>Spent: {currency}{totalMonthlyExpense.toFixed(2)}</span>
                        <span>Limit: {currency}{budgetLimit}</span>
                    </div>
                    <div style={{ width: '100%', backgroundColor: 'var(--border)', height: '12px', borderRadius: '6px', overflow: 'hidden' }}>
                        <div style={{
                            width: `${progressPercent}%`,
                            backgroundColor: progressPercent > 90 ? 'var(--danger)' : 'var(--primary)',
                            height: '100%',
                            transition: 'width 0.3s'
                        }}></div>
                    </div>
                    <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--text-gray)', textAlign: 'right' }}>
                        {progressPercent.toFixed(1)}% Used
                    </p>
                </div>

                <form onSubmit={handleUpdateBudget} style={{ display: 'flex', gap: '10px' }}>
                    <input
                        type="number"
                        className="form-control"
                        style={{ width: '200px' }}
                        value={budgetLimit}
                        onChange={(e) => setBudgetLimit(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary">Set Budget</button>
                </form>
            </div>

            <div className="grid grid-cols-2">
                <div className="card">
                    <h2>Category Budget Limits</h2>
                    <p style={{ color: 'var(--text-gray)', fontSize: '0.85rem', marginBottom: '1rem' }}>Set budget for each specific category</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {categories.map(c => (
                            <div key={c._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontWeight: '500' }}>{c.name}</span>
                                <input
                                    type="number"
                                    className="form-control"
                                    style={{ width: '100px', padding: '5px 10px' }}
                                    placeholder="Limit"
                                    value={categoryBudgets[c.name] || ''}
                                    onChange={(e) => handleCategoryBudgetChange(c.name, e.target.value)}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="card">
                    <h2>Category Performance</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
                        {categories.map(c => {
                            const spent = expensesByCat[c.name] || 0;
                            const limit = categoryBudgets[c.name] || 0;
                            const catPercent = limit > 0 ? Math.min((spent / limit) * 100, 100) : 0;

                            if (!spent && !limit) return null; // hide empty categories if no limit or expense

                            return (
                                <div key={c._id}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.3rem' }}>
                                        <span>{c.name}</span>
                                        <span>{currency}{spent.toFixed(2)} / {limit ? `${currency}${limit}` : 'No Limit'}</span>
                                    </div>
                                    {limit > 0 && (
                                        <div style={{ width: '100%', backgroundColor: 'var(--border)', height: '6px', borderRadius: '3px' }}>
                                            <div style={{ width: `${catPercent}%`, backgroundColor: catPercent > 90 ? 'var(--danger)' : 'var(--accent)', height: '100%', borderRadius: '3px' }}></div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Budget;
