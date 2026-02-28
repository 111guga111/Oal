import { Link } from "react-router";
import OrdersPanel from "../components/OrderPanel";
import UsersPanel from "../components/UsersPanel"
import ProductsPanel from "../components/ProductsPanel";

const Admin = () => {

    return (
        <div className="min-h-screen bg-gray-50 p-8 flex flex-col gap-10">

            <div className="max-w-7xl mx-auto w-full flex justify-start">
                <Link 
                    to="/profile" 
                    className="px-6 py-2 border border-black text-black text-sm font-medium hover:bg-black hover:text-white transition duration-200"
                >
                    Back
                </Link>
            </div>

            <UsersPanel />

            <OrdersPanel />

            <ProductsPanel/>

        </div>
    );
};

export default Admin;