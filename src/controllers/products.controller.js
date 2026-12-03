import * as productsService from "../services/products.service.js";

export const getAllProducts = async (req, res) => {
    try {
        const products = await productsService.getAllProducts();
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener los productos" });
    }
}

export const getProductById = async (req, res) => {
    const { id } = req.params;
    try {
        const product = await productsService.getProductById(id);
        if (!product) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }
        res.json(product);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener el producto" });
    }
}

export const createProduct = async (req, res) => {
    const productData = req.body;
    if (!productData.nombre || productData.precio === undefined || productData.stock === undefined || !productData.categoria) {
        return res.status(400).json({ error: "Faltan campos requeridos: nombre, precio, stock, categoria" });
    }

    if (typeof productData.precio !== "number" || productData.precio < 0 || !Number.isInteger(productData.stock) || productData.stock < 0) {
        return res.status(400).json({ error: "precio debe ser un número positivo y stock un entero positivo" });
    }
    try {
        const newProduct = await productsService.createProduct(productData);
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ error: "Error al crear el producto" });
    }
}

export const updateProduct = async (req, res) => {
    const { id } = req.params;
    const productData = req.body;
    try {
        const updatedProduct = await productsService.updateProduct(id, productData);
        if (!updatedProduct) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }
        res.json(updatedProduct);
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar el producto" });
    }
}

export const deleteProduct = async (req, res) => {
    const { id } = req.params;
    try {
        const isDeleted = await productsService.deleteProduct(id);
        if (!isDeleted) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }
        res.json({ message: "Producto eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar el producto" });
    }
}
