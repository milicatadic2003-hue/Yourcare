import { Router } from "express";
import { Product } from "../models/Product.js";
import {getSmartRecommendations , getProducts , getProductById} from '../controllers/productController.js'
const router = Router();


router.get('/smart', getSmartRecommendations);
router.get('/:id', getProductById); 
router.get('/', getProducts);

export default router