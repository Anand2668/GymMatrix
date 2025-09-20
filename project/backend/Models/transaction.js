import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
    amount: Number,
    type: { type: String, enum: ["credit", "debit"], required: true },
    date: { type: Date, default: Date.now },
});

const Transaction = mongoose.model("Transaction", transactionSchema);
export default Transaction;