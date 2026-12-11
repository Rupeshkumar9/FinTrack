import express from 'express';
import budgetController from '../controllers/budgetController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.use(auth);
router.route('/')
.get(budgetController.getBudgets)
.post(budgetController.upsertBudget);

router.route('/:id')
.delete(budgetController.deleteBudget);

export default router;
