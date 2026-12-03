import { Router } from 'express';
const router = Router();
import * as productsController from '../controllers/products.controller.js';


router.get('/', productsController.getAllProducts);
router.get('/:id', productsController.getProductById);
router.post('/create', productsController.createProduct);
router.put('/:id', productsController.updateProduct);
router.delete('/:id', productsController.deleteProduct);

export default router;