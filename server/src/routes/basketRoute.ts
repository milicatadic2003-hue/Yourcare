import { Router } from 'express';
import { 
    addItemToBasket, 
    getBasket, 
    updateItemQuantity, 
    removeItemFromBasket 
} from '../controllers/basketController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', protect, getBasket);
router.post('/add', protect, addItemToBasket);
router.put('/update-quantity', protect, updateItemQuantity); 
router.delete('/item/:productId', protect, removeItemFromBasket);

export default router;