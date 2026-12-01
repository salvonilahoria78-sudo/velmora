import { Link } from "react-router-dom";
import { FaArrowRight, FaRegHeart } from "react-icons/fa";

function PromoBanner() {
return ( <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"> <div className="relative overflow-hidden rounded-3xl border border-pink-200 bg-gradient-to-r from-pink-100 via-rose-50 to-purple-100 p-8 shadow-xl shadow-pink-100/60 sm:p-12 lg:p-14">
            {/* Decorative Background */}
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-pink-200/40 blur-3xl"></div>
            <div className="absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-purple-200/40 blur-3xl"></div>

            <div className="relative z-10 flex flex-col items-center justify-between gap-8 md:flex-row">

                {/* Banner Content */}
                <div className="max-w-xl text-center md:text-left">

                    <span className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest text-pink-600">
                        A Little Beauty Treat
                    </span>

                    <h2 className="mt-5 text-3xl font-extrabold leading-tight text-slate-800 sm:text-4xl lg:text-5xl">
                        Your Glow,
                        <span className="block text-pink-600">
                            Your Rules.
                        </span>
                    </h2>

                    <p className="mt-4 max-w-lg text-sm leading-7 text-slate-600 sm:text-base">
                        Discover skincare and makeup essentials for your
                        everyday beauty routine. Find your favourites
                        and let your natural glow shine.
                    </p>

                    {/* Promo Code */}
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                        <span className="text-sm font-medium text-slate-600">
                            Your beauty treat:
                        </span>

                        <span className="rounded-lg border border-dashed border-pink-400 bg-white px-4 py-2 font-mono text-sm font-bold tracking-wider text-pink-600">
                            VELMORA20
                        </span>
                    </div>

                    <p className="mt-2 text-xs text-slate-500">
                        Promo code availability depends on your store's discount settings.
                    </p>
                </div>

                {/* Banner Buttons */}
                <div className="relative flex w-full flex-col items-center gap-4 sm:w-auto">

                    <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white bg-white/80 shadow-lg shadow-pink-200/50 sm:h-28 sm:w-28">
                        <FaRegHeart className="text-5xl text-pink-500 sm:text-6xl" />
                    </div>

                    <Link
                        to="/products"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-pink-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-pink-300/40 transition duration-300 hover:-translate-y-1 hover:bg-pink-700 sm:w-auto"
                    >
                        Explore Beauty
                        <FaArrowRight />
                    </Link>

                    <Link
                        to="/register"
                        className="w-full rounded-xl border border-pink-200 bg-white px-7 py-3 text-center text-sm font-semibold text-pink-700 transition duration-300 hover:border-pink-400 hover:bg-pink-50 sm:w-auto"
                    >
                        Join Velmora
                    </Link>

                </div>
            </div>
        </div>
    </section>
);

}

export default PromoBanner;
