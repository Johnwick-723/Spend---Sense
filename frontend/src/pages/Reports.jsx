import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import { CurrencyContext } from '../context/CurrencyContext';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const Reports = () => {
    const [transactions, setTransactions] = useState([]);
    const { currency } = useContext(CurrencyContext);

    useEffect(() => {
        fetchTransactions();
    }, []);

    const fetchTransactions = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/transactions');
            setTransactions(data);
        } catch (err) {
            console.error(err);
        }
    };

    const getExpenses = () => transactions.filter(t => t.type === 'Expense');

    // Highest spending category
    const expenseByCategory = getExpenses().reduce((acc, curr) => {
        acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
        return acc;
    }, {});

    let highestCategory = { name: 'None', amount: 0 };
    Object.keys(expenseByCategory).forEach(cat => {
        if (expenseByCategory[cat] > highestCategory.amount) {
            highestCategory = { name: cat, amount: expenseByCategory[cat] };
        }
    });

    const pieData = {
        labels: Object.keys(expenseByCategory),
        datasets: [
            {
                data: Object.values(expenseByCategory),
                backgroundColor: ['#F43F5E', '#8B5CF6', '#3B82F6', '#F59E0B', '#10B981', '#14B8A6', '#6366F1', '#EC4899'],
                hoverBackgroundColor: ['#E11D48', '#7C3AED', '#2563EB', '#D97706', '#059669', '#0D9488', '#4F46E5', '#DB2777']
            }
        ]
    };

    // Monthly summary bar chart (last 6 months)
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const currentMonth = new Date().getMonth();
    const last6Months = [];
    for (let i = 5; i >= 0; i--) {
        let d = new Date();
        d.setMonth(currentMonth - i);
        last6Months.push({ month: d.getMonth(), year: d.getFullYear(), label: monthNames[d.getMonth()] });
    }

    const barData = {
        labels: last6Months.map(m => m.label),
        datasets: [
            {
                label: 'Income',
                backgroundColor: '#10B981',
                data: last6Months.map(m => {
                    return transactions.filter(t => {
                        const d = new Date(t.date);
                        return d.getMonth() === m.month && d.getFullYear() === m.year && t.type === 'Income';
                    }).reduce((sum, t) => sum + t.amount, 0);
                })
            },
            {
                label: 'Expense',
                backgroundColor: '#F43F5E',
                data: last6Months.map(m => {
                    return transactions.filter(t => {
                        const d = new Date(t.date);
                        return d.getMonth() === m.month && d.getFullYear() === m.year && t.type === 'Expense';
                    }).reduce((sum, t) => sum + t.amount, 0);
                })
            }
        ]
    };

    return (
        <div>
            <h1>Reports & Charts</h1>

            <div className="card" style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div>
                    <h3>Spending Insights</h3>
                    <p style={{ marginTop: '0.5rem', color: 'var(--text-gray)' }}>Highest Spending Category</p>
                </div>
                <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                    <h2 style={{ color: 'var(--danger)', fontSize: '1.5rem' }}>{highestCategory.name}</h2>
                    <p style={{ fontWeight: '600' }}>{currency}{highestCategory.amount.toFixed(2)}</p>
                </div>
            </div>

            <div className="grid grid-cols-2">
                <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <h2 style={{ alignSelf: 'flex-start' }}>Expenses by Category</h2>
                    <div style={{ width: '80%', maxWidth: '300px', margin: 'auto' }}>
                        <Pie data={pieData} />
                    </div>
                </div>

                <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <h2 style={{ alignSelf: 'flex-start' }}>Monthly Financial Summary</h2>
                    <div style={{ width: '100%', height: '300px' }}>
                        <Bar
                            data={barData}
                            options={{ maintainAspectRatio: false }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reports;
