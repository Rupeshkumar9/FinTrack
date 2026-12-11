import express from 'express';
import transactionController from '../controllers/transactionController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.use(auth);
router.get('/summary', transactionController.getSummary);

router.route('/')
.get(transactionController.getTransactions)
.post(transactionController.createTransaction);

router.route('/:id')
.put(transactionController.updateTransaction)
.delete(transactionController.deleteTransaction);

export default router;

