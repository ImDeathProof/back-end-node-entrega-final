// Para pruebas temporales

const products = [
    { id: "1", nombre: "Producto 1", precio: 10.99 },
    { id: "2", nombre: "Producto 2", precio: 19.99 },
    { id: "3", nombre: "Producto 3", precio: 5.99 },
    { id: "4", nombre: "Producto 4", precio: 15.49 },
    { id: "5", nombre: "Producto 5", precio: 7.99 }
];

export const getAllProducts = async () => {
    return products;
}

export const getProductById = async (id) => {
    const product = products.find(p => p.id === id);
    return product || null;
}

export const createProduct = async (productData) => {
    const newProduct = {
        id: (products.length + 1).toString(),
        ...productData 
    };
    products.push(newProduct);
    return newProduct;
}

export const updateProduct = async (id, productData) => {
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return null;

    products[index] = { ...products[index], ...productData };
    return products[index];
}

export const deleteProduct = async (id) => {
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return false;

    products.splice(index, 1);
    return true;
}
