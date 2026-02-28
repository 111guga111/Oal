import { Link, useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import { useShop } from "../contexts/shopContext";

const ProductView = () => {

    const [message, setMessage] = useState(null);
    
    const { id } = useParams();
    const { getProductById, updateProduct, uploadProductImage, deleteProduct } = useShop();

    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);

    useEffect(() => {
        (async () => {
            const data = await getProductById(id);

            if (!data) return;

            setProduct(data);
            setName(data.name || "");
            setPrice(data.price ?? "");
            setStock(data.stock ?? "");
        })();
    }, [id]);

    useEffect(() => {
        return () => {
            if (preview) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    const handleUpdate = async () => {
        if (!product?._id) return;

        try{

            if (image) {
                const formData = new FormData();
                formData.append("image", image);
                await uploadProductImage(product._id, formData);
            }

            await updateProduct(product._id, {
                name: name !== "" ? name : undefined,
                price: price !== "" ? Number(price) : undefined,
                stock: stock !== "" ? Number(stock) : undefined
            });

            const updated = await getProductById(product._id);
            setProduct(updated);
            
            setMessage({ type: "success", text: "Updated successfully." });
            setPreview(null)
            setImage(null)
        }catch (error) {

            setMessage({ type: "error", text: error.message});
        }
        
    };

    const handleDelete = async () => {
        if (!product?._id) return;

        await deleteProduct(product._id);

        navigate("/admin");
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8 flex justify-center">

            <div className="w-full max-w-md bg-white border border-gray-200 shadow-sm p-10 flex flex-col gap-8">

                <Link to="/admin" className="text-sm text-gray-500 hover:text-black transition">
                    ← Back
                </Link>

                <h2 className="text-2xl font-semibold text-gray-900 text-center">
                    Product Details
                </h2>

                <p className="text-xs text-gray-400 break-all">
                    Product ID: {product?._id || "Unknown"}
                </p>

                <div className="flex flex-col items-center gap-6">
                    {preview && (
                        <div className="w-full text-center">
                            <p className="text-xs tracking-wide text-amber-500 uppercase font-medium">
                                Temporary Preview
                            </p>
                            <p className="text-[11px] text-gray-400 mt-1">
                                Image not saved until upload completes
                            </p>
                        </div>
                    )}
                    <img
                        src={preview || `${import.meta.env.VITE_BACKEND_URL}${product?.imgURL || "/photos/products/default.jpg"}`}
                        alt="Product"
                        className="w-44 h-44 object-cover border border-gray-200 shadow-sm"
                    />

                    <label className="cursor-pointer px-6 py-2 border border-black text-black text-sm font-medium hover:bg-black hover:text-white transition duration-200">
                        Change Product Image
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="hidden"
                        />
                    </label>

                </div>

                <div className="flex flex-col gap-3">
                    <label className="text-sm text-gray-700 font-medium">Name</label>
                    <input
                        className="p-3 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black bg-white transition"
                        value={name}
                        onChange={e => setName(e.target.value)}
                    />
                </div>

                <div className="flex flex-col gap-3">
                    <label className="text-sm text-gray-700 font-medium">Price</label>
                    <input
                        type="number"
                        className="p-3 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black bg-white transition"
                        value={price}
                        onChange={e => setPrice(e.target.value)}
                    />
                </div>

                <div className="flex flex-col gap-3">
                    <label className="text-sm text-gray-700 font-medium">Stock</label>
                    <input
                        type="number"
                        className="p-3 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black bg-white transition"
                        value={stock}
                        onChange={e => setStock(e.target.value)}
                    />
                </div>

                <div className="flex flex-col gap-4 pt-4">

                    <button
                        onClick={handleUpdate}
                        className="w-full py-3 border border-black text-black font-medium hover:bg-black hover:text-white transition duration-200"
                    >
                        Update Product
                    </button>

                    <button
                        onClick={handleDelete}
                        className="w-full py-3 border border-red-500 text-red-500 font-medium hover:bg-red-500 hover:text-white transition duration-200"
                    >
                        Delete Product
                    </button>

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

export default ProductView;