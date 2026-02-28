import CartProductsCard from "../components/CartProductCard";

const Cart = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-6 flex justify-center">

            <div className="w-full max-w-7xl bg-white border border-gray-200 shadow-sm p-10 flex flex-col gap-10">

                <h1 className="text-3xl font-semibold text-gray-900 text-left">
                    Shopping Cart
                </h1>

                <CartProductsCard />

            </div>
        </div>
    );
};

export default Cart;