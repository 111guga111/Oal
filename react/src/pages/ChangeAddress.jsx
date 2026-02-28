import { useState } from "react";
import { useUser } from "../contexts/userContext";
import { Link, useNavigate } from "react-router";

const ChangeAddressForm = () => {
    const { updateLocation } = useUser();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        country: "",
        city: "",
        street: ""
    });

    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value});
    };

    const handleSubmit = async(e) => {
        e.preventDefault();
        await updateLocation(form);

        setForm({
            country: "",
            city: "",
            street: ""
        });

        navigate("/profile");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-8">

            <div className="w-full max-w-md bg-white border border-gray-200 shadow-sm p-10 flex flex-col gap-8">

                <Link to="/profile" className="text-sm text-gray-500 hover:text-black transition">
                    ← Back
                </Link>

                <h2 className="text-3xl font-semibold text-center text-gray-900">
                    Change Address
                </h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">

                    <input
                        name="country"
                        placeholder="Country"
                        value={form.country}
                        onChange={handleChange}
                        required
                        className="p-3 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black bg-white transition"
                    />

                    <input
                        name="city"
                        placeholder="City"
                        value={form.city}
                        onChange={handleChange}
                        required
                        className="p-3 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black bg-white transition"
                    />

                    <input
                        name="street"
                        placeholder="Street"
                        value={form.street}
                        onChange={handleChange}
                        required
                        className="p-3 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-black bg-white transition"
                    />

                    <button
                        type="submit"
                        className="w-full py-3 border border-black text-black font-medium hover:bg-black hover:text-white transition duration-200"
                    >
                        Update Address
                    </button>

                </form>

            </div>

        </div>
    );
};

export default ChangeAddressForm;