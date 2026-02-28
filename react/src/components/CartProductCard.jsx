import { useState } from "react";
import { useCart } from "../contexts/cartContext";
import { useOrder } from "../contexts/orderContext";
import { useAuth } from "../contexts/authContext";
import { useNavigate } from "react-router";

const CartProductsCard = () => {

    const [message, setMessage] = useState(null);
    
    const { addToCart, deleteProductFromCart, cart } = useCart();
    const { createOrder } = useOrder();
    const { user } = useAuth();

    const navigate = useNavigate();

    const products = cart?.products || [];
    
    const [amount, setAmount] = useState({});

    const handleOrder = async () => {
        try {
            setMessage(null);
            await createOrder();

        } catch (error) {
            setMessage({ type: "error", text: error?.response?.data?.message || error.message });
        }
    };

    const handleAdd = async (pid) => {
        try {
            setMessage(null);
            const value = amount[pid] || 1;
            await addToCart(pid, value);

        } catch (error) {
            setMessage({ type: "error", text: error?.response?.data?.message || error.message });
        }
    };

    const handleRemove = async (pid) => {
        try {
            setMessage(null);
            const value = amount[pid] || 1;
            await deleteProductFromCart(pid, value);

        } catch (error) {
            setMessage({ type: "error", text: error?.response?.data?.message || error.message });
        }
    };

    

    return (
        <div className="bg-gray-50 py-10 px-6 text-gray-900">

            <h1 className="text-3xl font-semibold text-left mb-10">
                Cart Products
            </h1>

            {products.length === 0 ? (
                <p className="text-center text-gray-500 text-lg">
                    Your cart is empty.
                </p>
            ) : (
                <>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {products.map(product => {
                            const pid = product.productId;
                            
                            return (
                                <div 
                                    key={pid}
                                    className="bg-white border border-gray-200 hover:shadow-md transition duration-300 flex flex-col"
                                >
                                    <img 
                                        src={`${import.meta.env.VITE_BACKEND_URL}${product.imgURL || "/photos/products/Default.jpg"}`}
                                        alt={product.productName}
                                        className="w-full h-56 object-cover"
                                    />

                                    <div className="p-6 flex flex-col gap-2">

                                        <h2 className="text-lg font-medium text-gray-900">
                                            {product.productName}
                                        </h2>

                                        <p className="text-sm text-gray-400 uppercase tracking-wide">
                                            {product.category}
                                        </p>

                                        <p className="font-semibold text-gray-900 mt-2">
                                            ${product.price}
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            Quantity: {product.quantity}
                                        </p>

                                        <div className="flex items-center gap-3 mt-4">
                                            <button 
                                                className="px-3 py-1 border border-gray-300 hover:bg-gray-100 transition"
                                                onClick={() => handleRemove(pid)}
                                            >
                                                -
                                            </button>

                                            <input
                                                type="number"
                                                min="1"
                                                className="w-20 text-center py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black"
                                                value={amount[pid] ?? "1"}
                                                onChange={(e) =>
                                                    setAmount(prev => ({
                                                        ...prev,
                                                        [pid]: Number(e.target.value)
                                                    }))
                                                }
                                            />

                                            <button 
                                                className="px-3 py-1 border border-gray-300 hover:bg-gray-100 transition"
                                                onClick={() => handleAdd(pid)}
                                            >
                                                +
                                            </button>
                                        </div>

                                    </div>
                                </div>
                            );
                        })}



                    </div>
                    
                    {message && (
                        <div className={`p-2 rounded ${
                            message.type === "error" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"
                        }`}>
                            {message.text}
                        </div>
                    )}

                    <div className="mt-14 flex flex-col items-center gap-6 border-t border-gray-200 pt-10">
                        <h2 className="text-2xl font-semibold text-gray-900">
                            Total: ${cart?.total || 0}
                        </h2>
                        {(!user?.location?.country || !user?.location?.city || !user?.location?.street )?
                            <button 
                                onClick={() => navigate('/addressChange')}
                                
                                className="px-10 py-3 border border-black text-black font-medium hover:bg-black hover:text-white transition duration-200"
                            >
                                Please set your location
                            </button>
                            :
                            <button 
                                onClick={handleOrder}
                                className="px-10 py-3 border border-black text-black font-medium hover:bg-black hover:text-white transition duration-200"
                            >
                                Proceed to Checkout
                            </button>
                        }

                    </div>
                </>
            )}
        </div>
    );
};

export default CartProductsCard;