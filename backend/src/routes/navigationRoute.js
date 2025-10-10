import express from 'express';
import { handleNavigation, getHistory } from '../controllers/navigationController.js';
import { verifyAuth } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/request', verifyAuth, handleNavigation);
router.get('/history', verifyAuth, getHistory);

export default router;
