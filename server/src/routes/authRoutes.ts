import { Router } from 'express';
import { register , login , getMe, getRecommendations, updateSkinType } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';


const router = Router();

router.post('/register', register); 
router.post('/login', login);
router.get('/me', protect, getMe);
router.put('/update-skin', protect, updateSkinType);
router.get('/recommendations', protect, getRecommendations);
export default router;