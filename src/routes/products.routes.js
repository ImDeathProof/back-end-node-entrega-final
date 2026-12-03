import { Router } from 'express';
const router = Router();
import * as productsController from '../controllers/products.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';

// Acceso public
router.get('/', productsController.getAllProducts);
router.get('/:id', productsController.getProductById);
// Acceso privado (requiere autenticación)
router.post('/create', authenticate,productsController.createProduct);
router.put('/:id', authenticate, productsController.updateProduct);
router.delete('/:id', authenticate, productsController.deleteProduct);

export default router;