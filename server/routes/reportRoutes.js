import express from 'express';
import reportController from '../controllers/reportController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.use(auth);
router.get('/monthly', reportController.getMonthlyReport);
router.get('/category', reportController.getCategoryReport);
router.get('/export', reportController.exportCSV);

export default router;
