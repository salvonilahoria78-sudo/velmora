import { Link } from "react-router-dom";
import {
FaInstagram,
FaWhatsapp,
FaFacebookF,
FaEnvelope,
FaHome,
FaShoppingBag,
FaShoppingCart,
FaHeart,
FaUser,
FaArrowRight,
FaRegStar
} from "react-icons/fa";

function Footer() {
return ( <footer className="border-t border-pink-200 bg-gradient-to-br from-rose-50 via-pink-100 to-purple-100 pb-8 pt-14 text-slate-700">


        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">

            {/* Brand */}
            <div>
                <Link to="/" className="mb-4 inline-flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 text-lg font-black text-white shadow-md">
                        V
                    </span>

                    <div>
                        <h3 className="text-2xl font-extrabold tracking-tight text-pink-700">
                            Velmora
                        </h3>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-purple-600">
                            Beauty & Skincare
                        </p>
                    </div>
                </Link>

                <p className="max-w-sm text-sm leading-7 text-slate-600">
                    Discover your beauty favourites with Velmora.
                    Explore skincare, makeup and everyday essentials
                    made for your beauty routine.
                </p>

                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/70 px-4 py-2 text-xs font-semibold text-pink-700">
                    <FaRegStar />
                    Your Glow, Your Rules
                </div>
            </div>

            {/* Categories */}
            <div>
                <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-purple-900">
                    Shop Categories
                </h4>

                <div className="flex flex-col space-y-3 text-sm">
                    {[
                        "Face Wash",
                        "Serum",
                        "Moisturizer",
                        "Sunscreen",
                        "Makeup",
                        "Haircare"
                    ].map((category) => (
                        <Link
                            key={category}
                            to={`/products?category=${encodeURIComponent(category)}`}
                            className="transition hover:translate-x-1 hover:text-pink-600"
                        >
                            {category}
                        </Link>
                    ))}
                </div>
            </div>

            {/* Quick Links */}
            <div>
                <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-purple-900">
                    Quick Links
                </h4>

                <div className="flex flex-col space-y-4 text-sm">
                    <Link
                        to="/"
                        onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
                        className="flex items-center gap-3 transition hover:translate-x-1 hover:text-pink-600"
                    >
                        <FaHome className="text-pink-600" />
                        Home
                    </Link>

                    <Link
                        to="/products"
                        className="flex items-center gap-3 transition hover:translate-x-1 hover:text-pink-600"
                    >
                        <FaShoppingBag className="text-pink-600" />
                        All Products
                    </Link>

                    <Link
                        to="/cart"
                        className="flex items-center gap-3 transition hover:translate-x-1 hover:text-pink-600"
                    >
                        <FaShoppingCart className="text-pink-600" />
                        My Cart
                    </Link>

                    <Link
                        to="/wishlist"
                        className="flex items-center gap-3 transition hover:translate-x-1 hover:text-pink-600"
                    >
                        <FaHeart className="text-pink-600" />
                        Wishlist
                    </Link>

                    <Link
                        to="/profile"
                        className="flex items-center gap-3 transition hover:translate-x-1 hover:text-pink-600"
                    >
                        <FaUser className="text-pink-600" />
                        My Account
                    </Link>

                    <Link
                        to="/faq"
                        className="flex items-center gap-3 transition hover:translate-x-1 hover:text-pink-600"
                    >
                        <FaRegStar className="text-pink-600" />
                        FAQs
                    </Link>
                </div>
            </div>

            {/* Contact & Policies */}
            <div>
                <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-purple-900">
                    Contact & Support
                </h4>

                <a
                    href="mailto:support@velmora.com"
                    className="flex items-start gap-2 break-all text-sm transition hover:text-pink-600"
                >
                    <FaEnvelope className="mt-1 shrink-0 text-pink-600" />
                    support@velmora.com
                </a>

                <p className="mt-3 text-sm text-slate-600">
                    Mon – Sat: 9:00 AM – 8:00 PM IST
                </p>

                <h4 className="mb-3 mt-6 text-sm font-bold uppercase tracking-wider text-purple-900">
                    Policies
                </h4>

                <div className="flex flex-col gap-3 text-sm">
                    <Link to="/policies/return" className="transition hover:text-pink-600">
                        Return Policy
                    </Link>

                    <Link to="/policies/exchange" className="transition hover:text-pink-600">
                        Exchange Policy
                    </Link>

                    <Link to="/policies/privacy" className="transition hover:text-pink-600">
                        Privacy Policy
                    </Link>

                    <Link to="/policies/shipping" className="transition hover:text-pink-600">
                        Shipping Policy
                    </Link>
                </div>

                {/* Social Media */}
                <h4 className="mb-3 mt-6 text-sm font-bold uppercase tracking-wider text-purple-900">
                    Follow Us
                </h4>

                <div className="flex items-center gap-3">
                    <a
                        href="https://www.instagram.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-lg text-white shadow-md transition hover:-translate-y-1"
                    >
                        <FaInstagram />
                    </a>

                    <a
                        href="https://www.whatsapp.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="WhatsApp"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500 text-lg text-white shadow-md transition hover:-translate-y-1 hover:bg-green-600"
                    >
                        <FaWhatsapp />
                    </a>

                    <a
                        href="https://www.facebook.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-lg text-white shadow-md transition hover:-translate-y-1 hover:bg-blue-700"
                    >
                        <FaFacebookF />
                    </a>

                    <a
                        href="mailto:support@velmora.com"
                        aria-label="Email"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-600 text-lg text-white shadow-md transition hover:-translate-y-1 hover:bg-purple-700"
                    >
                        <FaEnvelope />
                    </a>
                </div>
            </div>

        </div>

        {/* Copyright */}
        <div className="mx-auto mt-12 max-w-7xl border-t border-pink-200 px-4 pt-6 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
            © {new Date().getFullYear()} Velmora Beauty. All rights reserved.
            <p className="mt-2 text-pink-600">
                Made with care for your everyday glow.
            </p>
        </div>

    </footer>
);


}

export default Footer;
