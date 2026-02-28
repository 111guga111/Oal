import { useState } from "react";
import { useShop } from "../contexts/shopContext";

const CreateProductForm = () => {

    const [ message, setMessage ] = useState(null)

    const { createProduct } = useShop();

    const [form, setForm] = useState({
        name: "",
        price: "",
        description: "",
        category: "",
        stock: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await createProduct({
                name: form.name,
                price: form.price !== "" ? Number(form.price) : undefined,
                description: form.description || undefined,
                category: form.category || undefined,
                stock: form.stock !== "" ? Number(form.stock) : undefined
            });

            setForm({
                name: "",
                price: "",
                description: "",
                category: "",
                stock: ""
            });

            setMessage({ type: "success", text: "Product created successfully." });

        } catch (error) {
            setMessage({ type: "error", text: error.message || "Failed to create product" });
        }
    };


    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-8">

            <form 
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white border border-gray-200 shadow-sm p-10 flex flex-col gap-6"
            >

                <h2 className="text-3xl font-semibold text-center text-gray-900">
                    Create Product
                </h2>

                <input
                    name="name"
                    placeholder="Product name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="p-3 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black bg-white transition"
                />

                <input
                    name="price"
                    type="number"
                    placeholder="Price"
                    value={form.price}
                    onChange={handleChange}
                    required
                    className="p-3 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black bg-white transition"
                />

                <input
                    name="description"
                    placeholder="Description"
                    value={form.description}
                    onChange={handleChange}
                    className="p-3 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black bg-white transition"
                />

                <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    required
                    className="p-3 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black bg-white transition"
                >
                    <option value="">Select Category</option>
                    <option value="clothing">Clothing</option>
                    <option value="accessories">Accessories</option>
                    <option value="shoes">Shoes</option>
                    
                </select>

                <input
                    name="stock"
                    type="number"
                    placeholder="Stock"
                    value={form.stock}
                    onChange={handleChange}
                    className="p-3 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black bg-white transition"
                />

                <button 
                    type="submit"
                    className="w-full py-3 border border-black text-black font-medium hover:bg-black hover:text-white transition duration-200"
                >
                    Create Product
                </button>

                {message && (
                    <div className={`p-2 rounded ${
                        message.type === "error" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"
                    }`}>
                        {message.text}
                    </div>
                )}
            </form>

        </div>
    );
};

export default CreateProductForm;