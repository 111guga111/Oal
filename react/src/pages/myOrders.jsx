import { useEffect, useState } from "react";
import { useOrder } from "../contexts/orderContext";

const MyOrders = () => {
    const { myOrders, getUserOrders, cencelMyOrder } = useOrder();
    const [ statusFilter, setStatusFilter ] = useState('all');

    const everyStatus = ["All", "Pending", "Processing", "Shipped", "Completed", "Cancelled"]

    useEffect(()=>{
        getUserOrders(statusFilter)
    },[statusFilter])

    const handleCencel = async(id) =>{
        await cencelMyOrder(id)
        await getUserOrders(statusFilter)
    }

    const filterClass = (active) =>
    "relative transition-all duration-300 ease-in-out after:absolute after:transition-all after:bottom-0 after:h-[2px] hover:after:left-[0%] hover:after:w-[100%] pb-1 " +
    (active? 
        "text-amber-400 font-bold after:left-[0%] after:w-[100%] after:bg-amber-400"
        : 
        "text-black after:left-[32.5%] after:w-[25%] after:bg-black"
    );


    return (
        <div className="min-h-screen bg-gray-50 py-12 px-6 flex justify-center">
            <div className="w-full max-w-5xl bg-white border border-gray-200 shadow-sm p-10 flex flex-col gap-10">

                <h1 className="text-3xl font-semibold text-gray-900">
                    My Orders
                </h1>
                
                <div className="bg-white border-b sticky top-0 z-20">
                    <div className="max-w-7xl mx-auto flex gap-6 px-6 py-4">
                        {everyStatus.map((filterStatus) => {
                            const active = statusFilter === filterStatus.toLowerCase();

                            return (
                                <button
                                    key={filterStatus}
                                    onClick={() => setStatusFilter(filterStatus.toLowerCase())}
                                    className={filterClass(active)}
                                >
                                    {filterStatus}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {myOrders.length === 0 ? (
                    <p className="text-center text-gray-500 text-lg">
                        You have no orders yet.
                    </p>
                ) : (
                    <div className="flex flex-col gap-8">

                        {myOrders.map(order => (
                            <div
                                key={order._id}
                                className="border border-gray-200 hover:shadow-md transition duration-200"
                            >
                                <div>

                                    
                                    <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 bg-gray-50 px-6 py-4 border-b border-gray-200">

                                        <div className="flex flex-col">
                                            <span className="text-xs text-gray-400 uppercase tracking-wide">
                                                Order ID
                                            </span>
                                            <span className="text-sm font-medium text-gray-900">
                                                {order._id}
                                            </span>
                                        </div>

                                        <div className="flex flex-col">
                                            <span className="text-xs text-gray-400 uppercase tracking-wide">
                                                Destination
                                            </span>
                                            <span className=" flex gap-2 text-sm font-medium text-gray-900"> 
                                                <p>country: {order.location?.country || 'unknown'}</p>
                                                <p>city: {order.location?.city || 'unknown'}</p>
                                                <p>street: {order.location?.street || 'unknown'}</p>
                                            </span>
                                        </div>

                                        <div className="flex flex-col">
                                            <span className="text-xs text-gray-400 uppercase tracking-wide">
                                                Status
                                            </span>
                                            <span className="text-sm font-medium text-gray-900"> 
                                                {order.status}
                                            </span>
                                        </div>

                                        <div className="text-lg font-semibold text-gray-900">
                                            ${order.total}
                                        </div>
                                    </div>

                            
                                    <div className="divide-y divide-gray-200">

                                        {order.products.map(product => (
                                            <div
                                                key={product.productId} 
                                                className="flex items-center gap-6 px-6 py-5"
                                            >
                                                <img
                                                    src={`${import.meta.env.VITE_BACKEND_URL}${product.imgURL || "/photos/products/Default.jpg"}`}
                                                    alt={product.productName}
                                                    className="w-20 h-20 object-cover border border-gray-200"
                                                />

                                                <div className="flex-1">
                                                    <h2 className="text-sm font-medium text-gray-900">
                                                        {product.productName}
                                                    </h2>
                                                    <p className="text-xs text-gray-500">
                                                        {product.category}
                                                    </p>
                                                </div>

                                                <div className="text-sm text-gray-600">
                                                    x{product.quantity}
                                                </div>

                                                <div className="text-sm font-medium text-gray-900">
                                                    ${product.price}
                                                </div>
                                            </div>
                                        ))}

                                    </div>

                                    {(order.status != 'cancelled' && order.status != 'completed') &&
                                        <div className="border-t border-gray-200 px-6 py-6 flex justify-center">
                                            <button
                                                onClick={() => handleCencel(order._id)}
                                                className="w-full md:w-1/2 py-3 border border-red-500 text-red-500 font-medium hover:bg-red-500 hover:text-white transition duration-200"
                                            >
                                                Cancel Order
                                            </button>
                                        </div>
                                    }
                                    {order.status === 'completed' &&
                                        <div className="border-t border-gray-200 px-6 py-6 flex justify-center items-center text-center">
                                            <p
                                    
                                                className="w-full md:w-1/2 py-3 text-amber-500 font-medium"
                                            >
                                                Order Delivered!
                                            </p>
                                        </div>
                                    }

                                </div>
                            </div>
                        ))}

                    </div>
                )}

            </div>
        </div>
    );
};

export default MyOrders;