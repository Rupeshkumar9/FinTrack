import express from 'express';
import blogController from '../controllers/blogController.js';

const router = express.Router();

router.get('/', blogController.getBlogs);
router.get('/:slug', blogController.getBlogBySlug);

export default router;
