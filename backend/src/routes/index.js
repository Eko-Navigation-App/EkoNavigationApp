import express from 'express';
import authRoutes from './authRoute.js';
import languageRoutes from './languageRoute.js';
import navigationRoutes from './navigationRoute.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/language', languageRoutes);
router.use('/navigation', navigationRoutes);

export default router;
