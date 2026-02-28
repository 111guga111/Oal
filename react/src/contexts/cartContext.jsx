import { createContext, useContext, useEffect, useState,} from "react";
import { useAuth } from "./authContext";


const CartContext = createContext()

export const useCart = () => useContext(CartContext)

export const CartProvider = ({children}) => {
    const [cart, setCart] = useState([]);
    const { user } = useAuth()

    useEffect(() => {
        getCart()
    },[user])


    const getCart = async() =>{
        try{
            const res = await fetch(`${import.meta.env.VITE_API_URL}/cart`,{
                credentials:'include'
            });

            const data = await res.json();

            
            setCart(data)

        }catch(err){
            console.error(err)
        }
    };

    const addToCart = async (productId, amount = null) => {
        try {
            const res = await fetch(
                `${import.meta.env.VITE_API_URL}/cart/add`,
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        id: productId,
                        amount
                    })
                }
            );

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Failed to add to cart.")
            }

            setCart(data);
            return { success: true };

        } catch (error) {
            console.error(error);
            throw error;
        }
    };
        
    const deleteProductFromCart = async (productId, amount = null) => {
        try {
            const options = {
                method: "DELETE",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                }
            };

            if (amount !== null) {
                options.body = JSON.stringify({ amount });
            }

            const res = await fetch(`${import.meta.env.VITE_API_URL}/cart/${productId}`,options);

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Failed to delete product.")
            }

            setCart(data);
            return { success: true };

        } catch (error) {
            console.error(error);
            throw error;
        }
    };

    return(<>

        <CartContext.Provider value={{ getCart, addToCart, deleteProductFromCart, cart }}>
            {children}
        </CartContext.Provider>
    
    </>)
}

 