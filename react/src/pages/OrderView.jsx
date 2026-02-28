import { Link, useParams } from "react-router";
import { useEffect, useState } from "react";
import { useOrder } from "../contexts/orderContext";

const OrderView = () => {

    const [message, setMessage] = useState(null);

    const { id } = useParams();
    const { getOrderById, updateOrder } = useOrder();

    const [order, setOrder] = useState(null);
    const [status, setStatus] = useState("");
    const [deliveryTime, setDeliveryTime] = useState("");

    useEffect(() => {

        (async () => {
            const data = await getOrderById(id);

            if (!data) return;

            setOrder(data);
            setStatus(data.status || "");
            setDeliveryTime(
                data.deliveryTime
                    ? new Date(data.deliveryTime).toISOString().slice(0, 16)
                    : ""
            );

        })();

    }, [id]);

    const handleUpdate = async () => {

        if (!order?._id) return;
        try{
            const updated = await updateOrder(order._id, {
                status,
                deliveryTime: deliveryTime ? new Date(deliveryTime) : undefined
            });

            setOrder(updated);

            setMessage({ type: "success", text: "Updated successfully." });
        }catch(error){

            setMessage({ type: "error", text: error.message});
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8 flex justify-center">

            <div className="w-full max-w-md bg-white border border-gray-200 shadow-sm p-10 flex flex-col gap-8">

                <Link to="/admin" className="text-sm text-gray-500 hover:text-black transition self-start">
                    ← Back
                </Link>

                <h2 className="text-2xl font-semibold text-gray-900 text-center">
                    Order Details
                </h2>

                <div className="text-sm text-gray-400 break-all">
                    Order ID: {order?._id || "Unknown"}
                </div>

                <div className="font-semibold text-gray-900">
                    Total: ${order?.total ?? 0}
                </div>

                <div className="flex flex-col gap-3">
                    <label className="text-sm text-gray-700 font-medium">Status</label>

                    <select
                        className="p-3 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black bg-white transition"
                        value={status}
                        onChange={e => setStatus(e.target.value)}
                    >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </div>

                <div className="flex flex-col gap-3">
                    <label className="text-sm text-gray-700 font-medium">Delivery Time</label>

                    <input
                        type="datetime-local"
                        className="p-3 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black bg-white transition"
                        value={deliveryTime}
                        onChange={e => setDeliveryTime(e.target.value)}
                    />
                </div>

                <button 
                    onClick={handleUpdate}
                    className="w-full py-3 border border-black text-black font-medium hover:bg-black hover:text-white transition duration-200"
                >
                    Update Order
                </button>

                <div className="border-t border-gray-200 pt-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Products
                    </h3>

                    <ul className="space-y-2 text-sm text-gray-600">
                        {order?.products?.map(p => (
                            <li key={p.productId}>
                                {p.productName} — {p.quantity} x ${p.price}
                            </li>
                        ))}
                    </ul>
                </div>
                
                {message && (
                    <div className={`p-2 rounded ${
                        message.type === "error" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"
                    }`}>
                        {message.text}
                    </div>
                )}
            </div>

        </div>
    );
};

export default OrderView;