import ShopProductsCard from "../components/ShopProductCard";
import { useSearchParams } from "react-router";

import banner1 from "../assets/secondPageBanner1.svg"

const Shop = () => {

    const [searchParams, setSearchParams] = useSearchParams();
    
    const category = searchParams.get("category") || "all";
    const search = searchParams.get("search") || "";


    const Categories = ["All", "Clothing", "Shoes", "Accessories"];
    

    const categoryClass = (active) => 
    "relative transition-all duration-300 ease-in-out after:absolute after:transition-all after:bottom-0 after:h-[2px] hover:after:left-[0%] hover:after:w-[100%] pb-1 " +
    (active? 
        "text-amber-400 font-bold after:left-[0%] after:w-[100%] after:bg-amber-400"
        : 
        "text-black after:left-[32.5%] after:w-[25%] after:bg-black"
    );


    return (
        <div className="bg-gray-50 min-h-screen text-gray-900">

          
            <div className="w-full border-b">
                <div className="relative w-full overflow-hidden">
                    <img
                        src={banner1}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover"
                    />

                    <div className="relative z-10 max-w-7xl mx-auto px-6 py-14 text-center">
                        <h1 className="text-4xl md:text-5xl font-semibold tracking-wide">
                            OAL
                        </h1>
                        <p className="mt-3 text-gray-500 text-lg tracking-wide">
                            Only Accept Luxury
                        </p>
                        <p className="mt-4 text-gray-400 max-w-xl mx-auto text-sm">
                            Premium essentials designed with precision, quality,
                            and timeless minimalism.
                        </p>
                    </div>
                </div>
            </div>

           
            <div className="flex bg-white border-b sticky top-0 z-20">
                <div className="flex gap-6 px-6 py-4">
                    {Categories.map((item) => {
                        const active = category === item.toLowerCase();

                        return (
                            <button
                                key={item}
                                onClick={() => ( setSearchParams({ category: item.toLowerCase() }) )}
                                className={categoryClass(active)}
                            >
                                {item}
                            </button>
                        );
                    })}
                </div>

                <div className="flex flex-1 justify-center items-center">
                    <div className="relative w-full sm:w-3/4 md:w-1/2 lg:w-1/3 mx-auto rounded-b-sm">
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => setSearchParams({category, search:e.target.value})}
                            className="w-full border border-gray-300 bg-transparent py-2 px-1 text-sm tracking-wide outline transition-all duration-300 focus:scale-105 focus:border-amber-400 focus:placeholder-gray-400"
                        />
                    </div>
                </div>
            </div>

        
            <div className="max-w-7xl mx-auto px-6 py-10">
                <ShopProductsCard categoryFilter={category} searchFilter={search} />
            </div>

        </div>
    );
};

export default Shop;