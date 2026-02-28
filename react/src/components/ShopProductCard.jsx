import { useState, useEffect } from "react";
import { useShop } from "../contexts/shopContext";
import { useNavigate } from "react-router";

const ShopProductsCard = ({ categoryFilter, searchFilter }) => {
    
    const { getProducts, products, totalDocuments } = useShop();

    const navigate = useNavigate();

    const [page, setPage] = useState(1);

    const limit = 8;
    const totalPages = totalDocuments
        ? Math.ceil(totalDocuments / limit)
        : 1;

    useEffect(() => {
        getProducts(page, limit, categoryFilter, searchFilter);
    }, [page, categoryFilter, searchFilter]);

    return (
        <div className="bg-gray-50 min-h-screen text-gray-900">
            <div className="max-w-7xl mx-auto px-6 py-10">

                <h1 className="text-2xl font-semibold mb-8">
                    Products
                </h1>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products?.map(product => (
                        <div
                            key={product._id}
                            onClick={() => navigate(`/productDetails/${product._id}`)}
                            className="bg-white border border-gray-200 hover:shadow-md transition duration-300 flex flex-col group cursor-pointer"
                        >
                            <div className="h-56 w-full overflow-hidden bg-gray-100">
                                <img
                                    src={`${import.meta.env.VITE_BACKEND_URL}${product.imgURL || "/photos/products/Default.jpg"}`}
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                                />
                            </div>

                            <div className="p-5 flex flex-col flex-1">

                                <h2 className="font-medium text-gray-900 truncate">
                                    {product.name}
                                </h2>

                                <p className="text-xs text-gray-400 uppercase tracking-wide mt-1">
                                    {product.category}
                                </p>

                                <p className="text-lg font-semibold text-gray-900 mt-3">
                                    ${product.price}
                                </p>

                                <p className={`text-xs mt-1 ${
                                    product.stock > 0 ?
                                    "text-amber-400"
                                    : 
                                    "text-red-500"
                                }`}>
                                    {product.stock > 0 ?
                                    `In Stock (${product.stock})`
                                    :
                                    "Out of Stock"
                                }
                                </p>

                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center items-center gap-8 mt-14 text-sm">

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
        </div>
    );
};

export default ShopProductsCard;