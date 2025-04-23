import express from 'express';
import adminController from '../controllers/adminController.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import adminMiddleware from '../middlewares/adminMiddleware.js';

const router = express.Router();

/**
 * @route GET /admin/stats
 * @desc Obtém estatísticas do sistema
 * @access Private/Admin
 */
router.get('/stats', authMiddleware, adminMiddleware, adminController.getStats.bind(adminController));

export default router;