import { collection, getDocs, getDoc, addDoc, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../config/firebase.js";

const productsCollection = collection(db, "products");

const getAllProducts = async () => {
    const querySnapshot = await getDocs(productsCollection);
    const products = querySnapshot.docs.map(item =>
    ({
        id: item.id,
        ...item.data()
    }));
    return products;
}

const getProductById = async (id) => {
    const docRef = doc(db, "products", id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
    } else {
        return null;
    }
}

const createProduct = async (productData) => {
    const newProduct = await addDoc(productsCollection, productData);
    return { id: newProduct.id, ...productData };
}

const updateProduct = async (id, productData) => {
    const docRef = doc(db, "products", id);
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) {
        return null;
    }
    await updateDoc(docRef, productData);
    return { id, ...productData };
}

const deleteProduct = async (id) => {
    const docRef = doc(db, "products", id);
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) {
        return null;
    }
    await deleteDoc(docRef);
    return { id };
}

export { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct };