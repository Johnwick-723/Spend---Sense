import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CurrencyContext } from '../context/CurrencyContext';

const CalendarView = () => {
    const [transactions, setTransactions] = useState([]);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());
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

    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
    };

    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
        days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
        days.push(new Date(currentYear, currentMonth, i));
    }

    const getTransactionsForDate = (date) => {
        if (!date) return [];
        return transactions.filter(t => {
            const tDate = new Date(t.date);
            return tDate.getDate() === date.getDate() &&
                tDate.getMonth() === date.getMonth() &&
                tDate.getFullYear() === date.getFullYear();
        });
    };

    const selectedDateTransactions = getTransactionsForDate(selectedDate);

    return (
        <div>
            <h1>Calendar</h1>
            <div className="grid grid-cols-2">
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <button className="btn" onClick={handlePrevMonth} style={{ background: 'transparent', color: 'var(--text-dark)' }}><ChevronLeft size={20} /></button>
                        <h2 style={{ margin: 0 }}>{currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</h2>
                        <button className="btn" onClick={handleNextMonth} style={{ background: 'transparent', color: 'var(--text-dark)' }}><ChevronRight size={20} /></button>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '5px', textAlign: 'center', marginBottom: '10px', fontWeight: 'bold' }}>
                        <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '5px' }}>
                        {days.map((date, idx) => {
                            if (!date) return <div key={idx} style={{ padding: '10px' }}></div>;

                            const dayTx = getTransactionsForDate(date);
                            const hasIncome = dayTx.some(t => t.type === 'Income');
                            const hasExpense = dayTx.some(t => t.type === 'Expense');
                            const isSelected = selectedDate && date.getDate() === selectedDate.getDate() && date.getMonth() === selectedDate.getMonth() && date.getFullYear() === selectedDate.getFullYear();

                            return (
                                <div
                                    key={idx}
                                    onClick={() => setSelectedDate(date)}
                                    style={{
                                        padding: '10px 5px',
                                        textAlign: 'center',
                                        backgroundColor: isSelected ? 'var(--primary)' : 'var(--background)',
                                        color: isSelected ? '#fff' : 'inherit',
                                        borderRadius: '8px',
                                        cursor: 'pointer',
                                        border: '1px solid var(--border)',
                                        display: 'flex', flexDirection: 'column', alignItems: 'center'
                                    }}
                                >
                                    <span style={{ fontWeight: '500' }}>{date.getDate()}</span>
                                    <div style={{ display: 'flex', gap: '3px', marginTop: '4px' }}>
                                        {hasIncome && <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: isSelected ? '#fff' : 'var(--accent)' }}></span>}
                                        {hasExpense && <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: isSelected ? '#fff' : 'var(--danger)' }}></span>}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="card">
                    <h2>Transactions on {selectedDate ? selectedDate.toLocaleDateString() : ''}</h2>
                    {selectedDateTransactions.length > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '1rem' }}>
                            {selectedDateTransactions.map(t => (
                                <div key={t._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', backgroundColor: 'var(--background)', borderRadius: '8px', borderLeft: `4px solid ${t.type === 'Income' ? 'var(--accent)' : 'var(--danger)'}` }}>
                                    <div>
                                        <h4 style={{ margin: '0 0 5px 0' }}>{t.title}</h4>
                                        <span style={{ fontSize: '0.85rem', color: 'var(--text-gray)' }}>{t.category}</span>
                                    </div>
                                    <div style={{ fontWeight: 'bold', color: t.type === 'Income' ? 'var(--accent)' : 'var(--danger)' }}>
                                        {t.type === 'Income' ? '+' : '-'}{currency}{t.amount.toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p style={{ marginTop: '1rem', color: 'var(--text-gray)' }}>No transactions on this date.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CalendarView;
