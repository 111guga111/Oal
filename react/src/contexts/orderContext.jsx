import { createContext, useContext, useState } from "react";
import { useCart } from "./cartContext";


const OrderContext = createContext();

export const useOrder = () => useContext(OrderContext);

export const OrderProvider = ({ children }) => {
    const [myOrders, setMyOrders] = useState([]);
    const [orders, setOrders] = useState([]);
    const { getCart } = useCart();
    const [totalDocuments, setTotalDocuments] = useState(0);

    const getOrders = async (page = 1, limit = 5, status = "") => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/orders/AllOrders?page=${page}&limit=${limit}&status=${status}`,{ 
                    credentials: "include" 
                }
            );

            const data = await res.json();
            if (!res.ok){
                throw new Error(data.message);
            }

            setOrders(data.orders);
            setTotalDocuments(data.totalDocuments);

            return data;

        } catch (error) {
            console.error(error.message);
            throw error;
        }
    };

    // Get user order with id (admin only)
    const getOrderById = async (id) => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/orders/${id}`,{
                    credentials: "include"
                }
            );

            const data = await res.json();

            if (!res.ok){
                throw new Error(data.message);
            }

            return data;

        } catch (error) {
            console.error(error.message);
            throw error;
        }
    };

    // Create order
    const createOrder = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/orders`, {
                method: "POST",
                credentials: "include"
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message);
            }

            getCart();
            getUserOrders();
            return data;

        } catch (error) {
            console.error(error.message);
            throw error;
        }
    };

    // Update order (admin only)
    const updateOrder = async (orderId, updateData) => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/orders/${orderId}`,{
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify(updateData)
                }
            );

            const data = await res.json();

            if (!res.ok){
                throw new Error(data.message);
            }

            await getOrders();

            return data;

        } catch (error) {
            console.error(error.message);
            throw error;
        }
    };

    // Get users all orders (admin and account owner only)
    const getUserOrders = async (filter) =>{
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/orders/userOrders?status=${filter}`,{
                    credentials: "include"
                }
            );

            const data = await res.json();

            if (!res.ok){
                throw new Error(data.message);
            }

            setMyOrders(data)

        } catch (error) {
            console.error(error.message);
            throw error;
        }
    }
    
    // Cencel order
    const cencelMyOrder = async (id) =>{
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/orders/cencelMyOrder/${id}`,{
                    method:'PATCH',
                    credentials: "include"
                }
            );

            const data = await res.json();

            if (!res.ok){
                throw new Error(data.message);
            }

            return data;

        } catch (error) {
            console.error(error.message);
            throw error;
        }
    }

    return (
        <OrderContext.Provider value={{getOrders ,createOrder, updateOrder, getOrderById, getUserOrders, cencelMyOrder,totalDocuments, myOrders, orders}}>
            {children}
        </OrderContext.Provider>
    );
};