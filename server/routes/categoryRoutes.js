import express from 'express';
import categoryController from '../controllers/categoryController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.use(auth);

router.route('/')
.get(categoryController.getCategories)
.post(categoryController.createCategory);

router.route('/:id')
.put(categoryController.updateCategory)
.delete(categoryController.deleteCategory);

export default router;
