
import { Link, useNavigate } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { useState, useEffect } from "react";
import {
    FaShoppingCart,
    FaHeart,
    FaSearch,
    FaChevronDown,
    FaBars,
    FaTimes,
} from "react-icons/fa";
import axios from "axios";

function Navbar({ onProfileClick }) {
    const navigate = useNavigate();
    const api = import.meta.env.VITE_API_URL;

    const [cartCount, setCartCount] = useState(0);
    const [searchText, setSearchText] = useState("");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const [user, setUser] = useState(() => {
        try {
            const saved = localStorage.getItem("loggedInUser");
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });

    // Update login status
    useEffect(() => {
        const checkLogin = () => {
            try {
                const saved = localStorage.getItem("loggedInUser");
                setUser(saved ? JSON.parse(saved) : null);
            } catch {
                setUser(null);
            }
        };

        window.addEventListener("authChange", checkLogin);
        window.addEventListener("storage", checkLogin);

        return () => {
            window.removeEventListener("authChange", checkLogin);
            window.removeEventListener("storage", checkLogin);
        };
    }, []);

    // Update cart count: Products + Combos
    useEffect(() => {
        const updateCartCount = async () => {
            try {
                const savedUser = localStorage.getItem("loggedInUser");

                if (!savedUser) {
                    setCartCount(0);
                    return;
                }

                const loggedUser = JSON.parse(savedUser);

                if (!loggedUser._id) {
                    setCartCount(0);
                    return;
                }

                const response = await axios.get(
                    `${api}/api/cart/get`,
                    {
                        params: {
                            userId: loggedUser._id,
                        },
                    }
                );

                const cart = response.data.cart || {};

                // Product quantity
                const products = cart.products || [];

                const validProducts = products.filter(
                    (item) => item.product?._id && Number(item.quantity) > 0
                );

                const productCount = validProducts.reduce(
                    (total, item) =>
                        total + Number(item.quantity || 0),
                    0
                );

                // Combo quantity
                const combos = cart.combos || [];

                const validCombos = combos.filter(
                    (item) => item.combo?._id && Number(item.quantity) > 0
                );

                const comboCount = validCombos.reduce(
                    (total, item) =>
                        total + Number(item.quantity || 0),
                    0
                );

                // Total: Products + Combos
                setCartCount(productCount + comboCount);

            } catch (error) {
                console.error(
                    "Navbar cart count error:",
                    error.response?.data || error
                );

                setCartCount(0);
            }
        };

        updateCartCount();

        window.addEventListener("cartUpdated", updateCartCount);
        window.addEventListener("authChange", updateCartCount);
        window.addEventListener("storage", updateCartCount);

        return () => {
            window.removeEventListener("cartUpdated", updateCartCount);
            window.removeEventListener("authChange", updateCartCount);
            window.removeEventListener("storage", updateCartCount);
        };
    }, []);

    // Navigation categories
    const categories = [
        {
            name: "Skincare",
            items: [
                "Face Wash",
                "Serum",
                "Moisturizer",
                "Sunscreen",
                "Face Mask & Scrub",
            ],
        },
        {
            name: "Makeup",
            items: [
                "Lipstick",
                "Foundation",
                "Concealer",
                "Compact Powder",
                "Mascara",
            ],
        },
        {
            name: "Haircare",
            items: [
                "Shampoo",
                "Conditioner",
                "Hair Serum",
                "Hair Mask",
            ],
        },
        {
            name: "Bodycare",
            items: [
                "Body Lotion",
                "Body Wash",
                "Body Scrub",
                "Hand Cream",
            ],
        },
    ];

    // Search products
    const handleSearch = (e) => {
        e.preventDefault();

        const query = searchText.trim();

        if (query) {
            navigate(`/Products?search=${encodeURIComponent(query)}`);
            setMobileMenuOpen(false);
        }
    };

    // Open category products
    const handleCategoryClick = (category) => {
        navigate(`/Products?category=${encodeURIComponent(category)}`);
        setMobileMenuOpen(false);
    };

    return (
        <header className="sticky top-0 z-50 w-full bg-[#FFFCFA] shadow-sm">

            {/* Top announcement bar */}
            <div className="hidden sm:flex items-center justify-center gap-8 bg-[#65345F] px-4 py-2 text-xs font-medium text-white">
                <span>✦ Free Shipping on Orders Above ₹499</span>
                <span>✓ Quality Beauty Products</span>
                <span>♡ Beauty Made for You</span>
            </div>

            {/* Main Navbar */}
            <div className="border-b border-pink-100">
                <div className="mx-auto flex min-h-[82px] max-w-[1500px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">

                    {/* Logo */}
                    <Link
                        to="/"
                        onClick={() => window.scrollTo({
                            top: 0,
                            behavior: "smooth",
                        })}
                        className="flex shrink-0 items-center"
                    >
                        <img
                            src="/logo.png"
                            alt="Velmora"
                            className="h-14 w-17 object-contain scale-220 sm:h-16 sm:w-16"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center gap-5 xl:flex">

                        <Link
                            to="/"
                            className="border-b-2 border-[#773D70] py-2 text-sm font-semibold text-[#51254B]"
                        >
                            Home
                        </Link>

                        {categories.map((category) => (
                            <div
                                key={category.name}
                                className="group relative"
                            >
                                <button
                                    type="button"
                                    className="flex items-center gap-1 py-2 text-sm font-medium text-[#462D45] transition hover:text-[#A34D91]"
                                >
                                    {category.name}

                                    <FaChevronDown
                                        size={10}
                                        className="transition-transform group-hover:rotate-180"
                                    />
                                </button>

                                {/* Dropdown */}
                                <div className="invisible absolute left-0 top-full z-50 mt-1 w-52 translate-y-2 rounded-xl border border-pink-100 bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">

                                    <p className="border-b border-pink-100 px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#A36A96]">
                                        {category.name}
                                    </p>

                                    {category.items.map((item) => (
                                        <button
                                            key={item}
                                            type="button"
                                            onClick={() =>
                                                handleCategoryClick(item)
                                            }
                                            className="block w-full rounded-lg px-3 py-2 text-left text-sm text-gray-700 transition hover:bg-pink-50 hover:text-[#873D78]"
                                        >
                                            {item}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}

                        <Link
                            to="/Combos"
                            className="py-2 text-sm font-medium text-[#462D45] transition hover:text-[#A34D91]"
                        >
                            Combos
                        </Link>

                        <Link
                            to="/Products"
                            className="py-2 text-sm font-medium text-[#A34467] transition hover:text-[#7C2D60]"
                        >
                            Offers
                        </Link>

                        <Link
                            to="/coupons"
                            className="py-2 text-sm font-medium text-[#A34467] transition hover:text-[#7C2D60]"
                        >
                            Coupons
                        </Link>
                    </nav>

                    {/* Search and Icons */}
                    <div className="flex items-center gap-2 sm:gap-3">

                        {/* Search */}
                        <form
                            onSubmit={handleSearch}
                            className="hidden md:block"
                        >
                            <div className="relative w-48 lg:w-64">
                                <input
                                    type="search"
                                    value={searchText}
                                    onChange={(e) =>
                                        setSearchText(e.target.value)
                                    }
                                    placeholder="Search beauty products..."
                                    className="w-full rounded-full border border-pink-100 bg-[#FCEBF4] py-2.5 pl-4 pr-10 text-xs text-[#57294F] outline-none transition placeholder:text-[#A77A9E] focus:border-[#C88AB9] focus:ring-2 focus:ring-pink-100"
                                />

                                <button
                                    type="submit"
                                    aria-label="Search products"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#743B6B] transition hover:text-[#B14D91]"
                                >
                                    <FaSearch size={16} />
                                </button>
                            </div>
                        </form>

                        {/* Profile */}
                        <button
                            type="button"
                            onClick={() => {
                                if (user) {
                                    navigate("/profile");
                                } else if (onProfileClick) {
                                    onProfileClick();
                                } else {
                                    navigate("/login");
                                }
                            }}
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F9EAF4] text-[#65345F] transition hover:bg-[#F0D6E8]"
                            title="Profile"
                            aria-label="Profile"
                        >
                            <CgProfile size={22} />
                        </button>

                        {/* Wishlist */}
                        <Link
                            to={user ? "/wishlist" : "/login"}
                            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#F9EAF4] text-[#9A477B] transition hover:bg-[#F0D6E8]"
                            title="Wishlist"
                            aria-label="Wishlist"
                        >
                            <FaHeart size={17} />
                        </Link>

                        {/* Cart */}
                        <Link
                            to="/cart"
                            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#F9EAF4] text-[#65345F] transition hover:bg-[#F0D6E8]"
                            title="Cart"
                            aria-label={`Cart, ${cartCount} items`}
                        >
                            <FaShoppingCart size={18} />

                            {cartCount > 0 && (
                                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#A34467] px-1 text-[10px] font-bold text-white">
                                    {cartCount > 99 ? "99+" : cartCount}
                                </span>
                            )}
                        </Link>

                        {/* Mobile Menu Button */}
                        <button
                            type="button"
                            onClick={() =>
                                setMobileMenuOpen(!mobileMenuOpen)
                            }
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F9EAF4] text-[#65345F] xl:hidden"
                            aria-label="Toggle navigation menu"
                        >
                            {mobileMenuOpen ? (
                                <FaTimes size={20} />
                            ) : (
                                <FaBars size={20} />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="border-b border-pink-100 bg-[#FFFCFA] px-5 py-4 shadow-lg xl:hidden">

                    {/* Mobile Search */}
                    <form
                        onSubmit={handleSearch}
                        className="relative mb-4"
                    >
                        <input
                            type="search"
                            value={searchText}
                            onChange={(e) =>
                                setSearchText(e.target.value)
                            }
                            placeholder="Search beauty products..."
                            className="w-full rounded-full border border-pink-200 bg-[#FCEBF4] py-3 pl-4 pr-11 text-sm outline-none focus:border-[#C88AB9]"
                        />

                        <button
                            type="submit"
                            aria-label="Search products"
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#743B6B]"
                        >
                            <FaSearch size={17} />
                        </button>
                    </form>

                    <Link
                        to="/"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block border-b border-pink-50 py-3 text-sm font-semibold text-[#57294F]"
                    >
                        Home
                    </Link>

                    {categories.map((category) => (
                        <div
                            key={category.name}
                            className="border-b border-pink-50 py-3"
                        >
                            <p className="mb-2 text-sm font-semibold text-[#57294F]">
                                {category.name}
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {category.items.map((item) => (
                                    <button
                                        key={item}
                                        type="button"
                                        onClick={() =>
                                            handleCategoryClick(item)
                                        }
                                        className="rounded-full border border-pink-100 bg-pink-50 px-3 py-1.5 text-xs text-[#743B6B] transition hover:bg-pink-100"
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}

                    <Link
                        to="/Combos"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block border-b border-pink-50 py-3 text-sm font-semibold text-[#57294F]"
                    >
                        Combos
                    </Link>

                    <Link
                        to="/Products"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block border-b border-pink-50 py-3 text-sm font-semibold text-[#57294F]"
                    >
                        Offers
                    </Link>

                    <Link
                        to="/coupons"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block border-b border-pink-50 py-3 text-sm font-semibold text-[#57294F]"
                    >
                        Coupons
                    </Link>
                </div>
            )}
        </header>
    );
}

export default Navbar;
