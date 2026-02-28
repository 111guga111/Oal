import { createContext, useContext, useState } from "react";

const ShopContext = createContext();

export const useShop = () => useContext(ShopContext);

export const ShopProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [totalDocuments, setTotalDocuments] = useState(0);

    // Get products list (admin only)
    const getProducts = async (page = 1, limit = 20, category="all", search = '') => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/products?page=${page}&limit=${limit}&category=${category}&search=${search}`,
                { credentials: "include" }
            );

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message);
            }

            setProducts(data.products || []);
            setTotalDocuments(data.total || 0);

            return data;

        } catch (error) {
            console.error(err.message);
            throw error;
        }
    };

    // Get product by id
    const getProductById = async (id) => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/products/${id}`, { 
                credentials: "include" 
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message);
            }

            return data;

        } catch (error) {
            console.error(error.message);
            throw error;
        }
    };

    // Update product (admin only)
    const updateProduct = async (productId, updateData) => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/products/${productId}`,{
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify(updateData)
                }
            );

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message);
            }

            await getProducts();

            return data;

        } catch (error) {
            console.error(error.message);
            throw error;
        }
    };

    // Create new product (admin only)
    const createProduct = async (productData) => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/products`,{
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify(productData)
                }
            );

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message);
            }

            await getProducts();

            return data;

        } catch (error) {
            console.error(error.message);
            throw error;
        }
    };

    // Delete product (admin only)
    const deleteProduct = async (productId) => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/products/${productId}`,{
                    method: "DELETE",
                    credentials: "include"
                }
            );

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message);
            }

            await getProducts();

            return data;

        } catch (error) {
            console.error(error.message);
            throw error;
        }
    };

    // Upload product image
    const uploadProductImage = async (productId, formData) => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/products/uploadImage/${productId}`,{
                    method: "PUT",
                    body: formData,
                    credentials: "include"
                }
            );

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message);
            }

            await getProducts();

            return data;

        } catch (error) { 
            console.error(error.message);
            throw error
        }
    };




    return (
        <ShopContext.Provider value={{getProducts, getProductById, updateProduct, createProduct, deleteProduct, uploadProductImage, products, totalDocuments, }}>
            {children}
        </ShopContext.Provider>
    );
};
  