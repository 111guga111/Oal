import { useEffect, useState } from "react";
import { useNavigate, Link, useSearchParams } from "react-router";
import { useShop } from "../contexts/shopContext";

const ProductsPanel = () => {
    const { getProducts, products, totalDocuments } = useShop();
    const navigate = useNavigate();

    const [searchParams, setSearchParams] = useSearchParams();
    const search = searchParams.get("search") || "";

    const [page, setPage] = useState(1);
    const limit = 5;

    const totalPages = totalDocuments? Math.ceil(totalDocuments / limit) : 1;

    const handleViewProduct = (productId) => {
        navigate(`/products/${productId}`);
    };

    useEffect(() => {
        getProducts(page, limit, undefined, search);
    }, [page, search]);


    useEffect(() => {
        setPage(1);
    }, [search]);

    return (
        <div className="w-full max-w-7xl mx-auto bg-white border border-gray-200 shadow-sm p-10 flex flex-col gap-8">

            <div className="flex justify-between items-center flex-wrap gap-4">
                <h2 className="text-2xl font-semibold text-gray-900">
                    Products
                </h2>

                <Link 
                    to="/productCreate"
                    className="px-6 py-2 border border-black text-black text-sm font-medium hover:bg-black hover:text-white transition duration-200"
                >
                    Create New Product
                </Link>
            </div>

            {/* SEARCH BAR */}
            <div className="w-full max-w-md">
                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) =>
                        setSearchParams({ search: e.target.value })
                    }
                    className="w-full border border-gray-300 py-2 px-3 text-sm outline-none focus:border-black transition"
                />
            </div>

            <ul className="divide-y divide-gray-200">
                {products?.map(product => (
                    <li 
                        key={product._id}
                        className="py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                    >
                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-gray-400">
                                Product ID
                            </span>
                            <span className="text-sm font-medium text-gray-900 truncate max-w-xs">
                                {product._id}
                            </span>
                        </div>

                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-gray-400">
                                Name
                            </span>
                            <span className="text-base font-medium text-gray-900">
                                {product.name}
                            </span>
                        </div>

                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-gray-400">
                                Price
                            </span>
                            <span className="text-sm font-semibold text-gray-900">
                                ${product.price}
                            </span>
                        </div>

                        <button 
                            onClick={() => handleViewProduct(product._id)}
                            className="px-5 py-2 border border-black text-black text-sm font-medium hover:bg-black hover:text-white transition duration-200"
                        >
                            View Details
                        </button>
                    </li>
                ))}
            </ul>

            <div className="flex items-center justify-center gap-10 text-sm pt-4 border-t border-gray-200">

                <button
                    onClick={() => setPage(p => Math.max(p - 1, 1))}
                    disabled={page === 1}
                    className="px-4 py-2 border border-gray-300 hover:bg-gray-100 disabled:opacity-40 transition"
                >
                    Previous
                </button>

                <span className="text-gray-600">
                    Page {page} / {totalPages}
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

export default ProductsPanel;