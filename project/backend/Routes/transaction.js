import express from 'express';
import * as transactionController from '../Controllers/transaction.js';    

const router = express.Router();

router.post('/transactions',transactionController.createTransaction);
router.get('/transactions',transactionController.getTransactions);
router.get('/balance',transactionController.getBalance);
router.delete('/transactions/:id',transactionController.deleteTransaction);


export default router; 