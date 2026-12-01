import { useEffect, useState } from "react";
import { FaArrowRight, FaLeaf } from "react-icons/fa";

function HeroSection() {
    const [activeSlide, setActiveSlide] = useState(0);

    const heroImages = [
        "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=85",
        "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=85",
        "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=85",
        "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=85",
    ];

    useEffect(() => {
        const slider = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % heroImages.length);
        }, 4000);

        return () => clearInterval(slider);
    }, []);

    return (
        <section className="relative overflow-hidden bg-gradient-to-r from-[#FFF6FA] via-[#F9EAF2] to-[#F4DDEB]">

            <div className="mx-auto grid min-h-[450px] max-w-[1600px] grid-cols-1 items-center gap-8 px-5 py-10 sm:px-10 lg:min-h-[480px] lg:grid-cols-2 lg:gap-5 lg:px-16">

                {/* LEFT CONTENT */}
                <div className="relative z-10 max-w-xl">

                    {/* Tag */}
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8C6DC] bg-white/80 px-4 py-2 text-xs font-semibold tracking-wide text-[#784568]">
                        <FaLeaf className="text-[#A45D88]" />
                        YOUR DAILY DOSE OF GLOW
                    </div>

                    {/* Heading */}
                    <h1 className="mb-4 text-4xl font-bold leading-tight tracking-tight text-[#42263D] sm:text-5xl lg:text-6xl">
                        Your Skin.
                        <br />
                        Your Glow.
                        <br />
                        <span className="font-serif italic text-[#A45185]">
                            Your Velmora.
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mb-6 max-w-md text-sm leading-7 text-[#715A6B] sm:text-base">
                        Discover skincare and makeup essentials made
                        for your everyday beauty ritual. Find your
                        favourites and let your natural glow shine.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-3">

                        <button
                            onClick={() => {
                                document.getElementById("featured")?.scrollIntoView({
                                    behavior: "smooth",
                                });
                            }}
                            className="flex items-center justify-center gap-3 rounded-full bg-[#783E69] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-1 hover:bg-[#603054]"
                        >
                            Shop Bestsellers
                            <FaArrowRight size={13} />
                        </button>

                        <button
                            onClick={() => {
                                document.getElementById("categories")?.scrollIntoView({
                                    behavior: "smooth",
                                });
                            }}
                            className="rounded-full border border-[#B986A8] bg-white/80 px-7 py-3.5 text-sm font-semibold text-[#783E69] transition hover:bg-[#F5E4EF]"
                        >
                            Explore Beauty
                        </button>

                    </div>

                    {/* Trust Message */}
                    <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[#785D70] sm:text-sm">
                        <FaLeaf className="text-[#A45185]" />
                        <span>Your beauty, your way</span>
                        <span className="text-[#D6A9C6]">•</span>
                        <span>Everyday essentials</span>
                    </div>

                </div>

                {/* RIGHT SIDE PRODUCT IMAGES */}
                <div className="relative mx-auto w-full max-w-[550px]">

                    {/* Background Circle */}
                    <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EAC7DC] opacity-60 blur-2xl sm:h-[380px] sm:w-[380px]"></div>

                    {/* Product Grid */}
                    <div className="relative grid grid-cols-2 gap-4">

                        {heroImages.map((image, index) => (
                            <div
                                key={image}
                                className={`relative overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-700 ${
                                    activeSlide === index
                                        ? "scale-105 ring-4 ring-[#B986A8]"
                                        : "scale-100"
                                }`}
                            >
                                <img
                                    src={image}
                                    alt={`Velmora beauty product ${index + 1}`}
                                    className="h-[150px] w-full object-cover sm:h-[185px]"
                                />

                                {activeSlide === index && (
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#42263D]/70 to-transparent p-3">
                                        <span className="text-xs font-semibold text-white">
                                            Velmora Beauty
                                        </span>
                                    </div>
                                )}
                            </div>
                        ))}

                    </div>

                    {/* Slider Dots */}
                    <div className="mt-5 flex justify-center gap-2">
                        {heroImages.map((_, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => setActiveSlide(index)}
                                aria-label={`Go to slide ${index + 1}`}
                                className={`h-2.5 rounded-full transition-all duration-300 ${
                                    activeSlide === index
                                        ? "w-8 bg-[#783E69]"
                                        : "w-2.5 bg-[#B986A8] hover:bg-[#A45185]"
                                }`}
                            />
                        ))}
                    </div>

                </div>

            </div>
        </section>
    );
}

export default HeroSection;