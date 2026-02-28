import { useEffect, useState } from "react";
import { Link } from "react-router";

import banner1 from "../assets/banner1.jpg";
import banner2 from "../assets/banner2.jpg";
import banner3 from "../assets/banner3.jpg";

const banners = [banner1, banner2, banner3];

const Home = () => {
    const [index, setIndex] = useState(0);
    const [fade, setFade] = useState(true);

    const FADE_DURATION = 600;
    const DISPLAY_TIME = 5000;

    useEffect(() => {

        const interval = setInterval(() => {
            setFade(false);

            setTimeout(() => {
                setIndex((prev) => (prev + 1) % banners.length);
                setFade(true);
            }, FADE_DURATION);

        }, DISPLAY_TIME);

        return () => clearInterval(interval);
    }, []);

    return (
        <main className="w-full flex flex-col items-center">

            <section className="relative w-full flex justify-center items-center overflow-hidden">
                <img
                    src={banners[index]}
                    alt="heroBanner"
                    className={`w-[90vw] h-[50vh] md:h-[60vh] lg:h-[70vh] object-cover rounded-2xl transition-opacity duration-1000 ${
                        fade ? "opacity-100" : "opacity-0"
                    }`}
                />

                <div className="absolute w-[90vw] h-[50vh] md:h-[60vh] lg:h-[70vh] bg-black/50 rounded-2xl flex flex-col justify-center items-center text-center px-6">
                    <h1 className="text-white text-3xl md:text-5xl font-bold mb-4">
                        Welcome to OAL
                    </h1>
                    <p className="text-gray-200 max-w-xl mb-6">
                        OAL is your platform for modern digital solutions.
                        Clean design, smooth experience, and powerful features
                        built for performance.
                    </p>
                    <Link
                        to="/shop"
                        className="px-6 py-3 bg-white text-black font-semibold rounded-xl hover:scale-105 transition"
                    >
                        Explore Now
                    </Link>
                </div>
            </section>

            <section className="mt-16 w-[90vw] grid md:grid-cols-3 gap-8 text-center">
                <div className="p-6 shadow-lg rounded-2xl">
                    <h3 className="text-xl font-semibold mb-2">Fast</h3>
                    <p className="text-gray-600">
                        Optimized performance and smooth transitions across the platform.
                    </p>
                </div>

                <div className="p-6 shadow-lg rounded-2xl">
                    <h3 className="text-xl font-semibold mb-2">Secure</h3>
                    <p className="text-gray-600">
                        Built with modern authentication and protected systems.
                    </p>
                </div>

                <div className="p-6 shadow-lg rounded-2xl">
                    <h3 className="text-xl font-semibold mb-2">Modern</h3>
                    <p className="text-gray-600">
                        Clean UI, responsive design, and scalable architecture.
                    </p>
                </div>
            </section>

        </main>
    );
};

export default Home;