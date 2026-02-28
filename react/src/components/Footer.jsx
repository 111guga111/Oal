import { Link } from "react-router";

const Footer = ()=>{

    return(<>
        <footer className="bg-black text-gray-300 mt-20">

           
            <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

            
                <div>
                    <h2 className="text-white text-xl font-semibold tracking-wide">
                        OAL
                    </h2>
                    <p className="mt-4 text-sm text-gray-400 leading-relaxed">
                        Only Accept Luxury. Premium essentials crafted with precision,
                        minimalism, and timeless quality.
                    </p>
                </div>

         
                <div>
                    <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">
                        Shop
                    </h3>
                    <ul className="space-y-3 text-sm">
                        <li><Link to="/shop?category=clothing" className="hover:text-amber-400 transition">Clothing</Link></li>
                        <li><Link to="/shop?category=shoes" className="hover:text-amber-400 transition">Shoes</Link></li>
                        <li><Link to="/shop?category=accessories" className="hover:text-amber-400 transition">Accessories</Link></li>
                        <li><Link to="/shop?category=all" className="hover:text-amber-400 transition">All</Link></li>
                    </ul>
                </div>

           
                <div>
                    <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">
                        Support
                    </h3>
                    <ul className="space-y-3 text-sm">
                        <li><p className="hover:text-amber-400 transition">Contact Us</p></li>
                        <li><p className="hover:text-amber-400 transition">Shipping</p></li>
                        <li><p className="hover:text-amber-400 transition">Returns</p></li>
                        <li><p className="hover:text-amber-400 transition">FAQs</p></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">
                        Stay Updated
                    </h3>
                    <p className="text-sm text-gray-400 mb-4">
                        Subscribe for exclusive drops and offers.
                    </p>

                    <div className="flex border border-gray-700">
                        <input
                            type="email"
                            placeholder="Your email"
                            className="w-full bg-transparent px-3 py-2 text-sm outline-none text-white placeholder-gray-500"
                        />
                        <button className="bg-amber-400 text-black px-4 text-sm font-medium hover:bg-amber-500 transition">
                            Join
                        </button>
                    </div>
                </div>

            </div>

           
            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 gap-4">

                <p>© {new Date().getFullYear()} OAL. All rights reserved.</p>

                <div className="flex gap-6">
                    <p className="hover:text-amber-400 transition">Privacy Policy</p>
                    <p className="hover:text-amber-400 transition">Terms</p>
                    <p className="hover:text-amber-400 transition">Cookies</p>
                </div>

                </div>
            </div>

            </footer>
    </>)
};


export default Footer;