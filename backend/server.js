import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import transactionRoutes from './routes/transactions.js';
import categoryRoutes from './routes/categories.js';
import noteRoutes from './routes/notes.js';
import feedbackRoutes from './routes/feedbacks.js';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Default Categories Seeding
import Category from './models/Category.js';
const seedCategories = async () => {
    try {
        const count = await Category.countDocuments();
        if (count === 0) {
            const defaultCategories = [
                { name: 'Salary', type: 'Income', color: '#10B981' },
                { name: 'Food', type: 'Expense', color: '#F43F5E' },
                { name: 'Rent', type: 'Expense', color: '#8B5CF6' },
                { name: 'Entertainment', type: 'Expense', color: '#3B82F6' },
                { name: 'Transport', type: 'Expense', color: '#F59E0B' }
            ];
            await Category.insertMany(defaultCategories);
            console.log('Default categories seeded');
        }
    } catch (error) {
        console.error('Error seeding categories', error);
    }
};

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/spendsense')
    .then(() => {
        console.log('MongoDB connected successfully');
        seedCategories();
    })
    .catch((err) => console.log('MongoDB connection error:', err));

app.use('/api', authRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/feedbacks', feedbackRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
