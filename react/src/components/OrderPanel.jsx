import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useOrder } from "../contexts/orderContext";

const OrdersPanel = () => {
    const { getOrders, orders, totalDocuments } = useOrder();
    const navigate = useNavigate();

    const [page, setPage] = useState(1);
    const limit = 5;

    const totalPages = totalDocuments ? Math.ceil(totalDocuments / limit) : 1;

    const handleViewOrder = (orderId) => {
        navigate(`/orders/${orderId}`);
    };

    useEffect(() => {
        getOrders(page, limit);
    }, [page]);

    return (
        <div className="w-full max-w-7xl mx-auto bg-white border border-gray-200 shadow-sm p-10 flex flex-col gap-8">

            <h2 className="text-2xl font-semibold text-gray-900 text-left">
                Orders
            </h2>

            <ul className="divide-y divide-gray-200">
                {orders?.map(order => (
                    <li 
                        key={order._id}
                        className="py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                    >
                        <div className="flex flex-col gap-1">
                            <span className="text-sm text-gray-500">
                                Order ID
                            </span>
                            <span className="text-sm font-medium text-gray-900">
                                {order._id}
                            </span>
                        </div>

                        <div className="flex flex-col gap-1">
                            <span className="text-sm text-gray-500">
                                Destination
                            </span>
                            <span className="text-sm font-medium text-gray-900 capitalize">
                                <p>Country:{order.location?.country}</p>
                                <p>City:{order.location?.city}</p>
                                <p>Street:{order.location?.street}</p>
                            </span>
                        </div>

                        <div className="flex flex-col gap-1">
                            <span className="text-sm text-gray-500">
                                Status
                            </span>
                            <span className="text-sm font-medium text-gray-900 capitalize">
                                {order.status}
                            </span>
                        </div>

                        <div className="flex flex-col gap-1">
                            <span className="text-sm text-gray-500">
                                Total
                            </span>
                            <span className="text-sm font-semibold text-gray-900">
                                ${order.total}
                            </span>
                        </div>

                        <button 
                            onClick={() => handleViewOrder(order._id)}
                            className="px-5 py-2 border border-black text-black text-sm font-medium hover:bg-black hover:text-white transition duration-200"
                        >
                            View Details
                        </button>
                    </li>
                ))}
            </ul>

            <div className="flex items-center justify-center gap-10 mt-6 text-sm">

                <button
                    onClick={() => setPage(p => Math.max(p - 1, 1))}
                    disabled={page === 1}
                    className="px-4 py-2 border border-gray-300 hover:bg-gray-100 disabled:opacity-40 transition"
                >
                    Previous
                </button>

                <span className="text-gray-600">
                    Page {page} of {totalPages}
                </span>

                <button
                    onClick={() => setPage(p => p + 1)}
                    disabled={page >= totalPages}
                    className="px-4 py-2 border border-gray-300 hover:bg-gray-100 disabled:opacity-40 transition"
                >
                    Next
                </button>

            </div>
        </div>
    );
};

export default OrdersPanel;