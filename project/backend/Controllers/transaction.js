import Transaction from "../Models/transaction.js";

export const createTransaction = async (req, res) => {
    try {
      const { amount, type } = req.body;
      if (!amount || !type) return res.status(400).json({ error: "Invalid data" });
  
      const transaction = new Transaction({ amount, type });
      await transaction.save();
      res.json(transaction);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
  
  export const getTransactions = async (req, res) => {
    try {
      const { type, startDate, endDate } = req.query;
      let filter = {};
      if (type) filter.type = type;
      if (startDate || endDate) {
        filter.date = {};
        if (startDate) filter.date.$gte = new Date(startDate);
        if (endDate) filter.date.$lte = new Date(endDate);
      }
      const transactions = await Transaction.find(filter);
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
  
  export const getBalance = async (req, res) => {
    try {
      const transactions = await Transaction.find();
      const balance = transactions.reduce((acc, t) => t.type === "credit" ? acc + t.amount : acc - t.amount, 0);
      res.json({ balance });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
  
  export const deleteTransaction = async (req, res) => {
    try {
      await Transaction.findByIdAndDelete(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };