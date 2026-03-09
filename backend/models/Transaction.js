import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
    title: { type: String, required: true },
    amount: { type: Number, required: true },
    category: { type: String, required: true }, // Simple string as per simplicity rule, or ObjectId
    date: { type: Date, required: true, default: Date.now },
    type: { type: String, enum: ['Income', 'Expense'], required: true },
    notes: { type: String },
    account: { type: String, enum: ['Cash', 'Bank', 'Wallet', 'UPI'], default: 'Cash' }
}, { timestamps: true });

export default mongoose.model('Transaction', transactionSchema);
