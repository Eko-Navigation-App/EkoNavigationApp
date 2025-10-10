import express from 'express';
import { setLanguagePreference } from '../controllers/languageController.js';
import { verifyAuth } from '../middlewares/authMiddleware.js';

const router = express.Router();
router.put('/set', verifyAuth, setLanguagePreference);

export default router;
