import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { useCart } from "../contexts/cartContext";
import { useShop } from "../contexts/shopContext";
import { useAuth } from "../contexts/authContext";

const ProductDetail = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const { addToCart } = useCart();
    const { getProductById } = useShop();

    const [product, setProduct] = useState(null);


    useEffect(() => async()=>{

        const data = await getProductById(id);
        setProduct(data);
        
    }, [id, addToCart]);

    const handleAdd = async () => {
        if (!product) return;
        await addToCart(product._id);
    };

    if (!product) return <div className="p-10">Product not found</div>;

    return (
        <div className="min-h-screen bg-gray-50 py-16">
            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">

                <div className="bg-white border border-gray-200">
                    <img
                        src={`${import.meta.env.VITE_BACKEND_URL}${product.imgURL}`}
                        alt={product.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="flex flex-col justify-center">

                    <p className="text-xs uppercase tracking-wide text-gray-400">
                        {product.category}
                    </p>

                    <h1 className="text-3xl font-semibold mt-2">
                        {product.name}
                    </h1>

                    <p className="text-xl font-medium mt-6">
                        ${product.price}
                    </p>

                    <p className="text-sm text-gray-600 mt-6">
                        {product.description}
                    </p>

                    <p className="text-sm mt-4 text-gray-500">
                        {product.stock > 0
                            ? `In Stock (${product.stock})`
                            : "Out of Stock"}
                    </p>

                    <div className="mt-8">
                        {user ? (
                            <button
                                onClick={handleAdd}
                                disabled={product.stock <= 0}
                                className="px-8 py-3 border border-black text-black font-medium hover:bg-black hover:text-white transition disabled:opacity-40"
                            >
                                Add to Cart
                            </button>
                        ) : (
                            <p className="text-sm text-gray-400">
                                Sign in to purchase
                            </p>
                        )}
                    </div>

                    <Link
                        to="/shop"
                        className="mt-8 text-sm text-gray-500 hover:text-black"
                    >
                        ← Back to Shop
                    </Link>

                </div>
            </div>
        </div>
    );
};

export default ProductDetail;