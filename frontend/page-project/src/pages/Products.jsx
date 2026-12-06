import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";

import {
    FaHeart,
    FaShoppingCart,
    FaTrash,
    FaBell,
    FaChevronDown,
    FaSlidersH
} from "react-icons/fa";

import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import { toast } from "react-toastify";

function Products() {
    const api = import.meta.env.VITE_API_URL;
    const [products, setProducts] = useState([]);
    const [discounts, setDiscounts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const [cartItems, setCartItems] = useState([]);

    const [searchText, setSearchText] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedSubcategories, setSelectedSubcategories] = useState([]);
    const [selectedRanges, setSelectedRanges] = useState([]);
    const [selectedCountries, setSelectedCountries] = useState([]);

    const [openFilters, setOpenFilters] = useState({
        price: true,
        category: true,
        subcategory: false,
        range: false,
        country: false
    });

    const [wishlist, setWishlist] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("wishlist") || "[]");
        } catch {
            return [];
        }
    });

    const [searchParams, setSearchParams] = useSearchParams();
    // Get search query from URL
    const searchQuery = searchParams.get("search") || "";

    // Update search input when URL changes
    useEffect(() => {
        setSearchText(searchQuery);
    }, [searchQuery]);
    const navigate = useNavigate();

    const selectedCategory = searchParams.get("category");

    useEffect(() => {
        if (selectedCategory) {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }
    }, [selectedCategory]);

    // Fetch cart
    const fetchCart = async () => {
        const loggedInUser = localStorage.getItem("loggedInUser");

        if (!loggedInUser) {
            setCartItems([]);
            return;
        }

        try {
            const user = JSON.parse(loggedInUser);

            if (!user._id) {
                setCartItems([]);
                return;
            }

            const response = await axios.get(
                `${api}/api/cart/get`,
                {
                    params: {
                        userId: user._id
                    }
                }
            );

            setCartItems(response.data.cart?.products || []);
        } catch (error) {
            console.error("Fetch cart error:", error.response?.data || error);
        }
    };

    // Fetch products
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setErrorMessage("");

                const response = await axios.get(
                    `${api}/api/products`
                );

                const fetchedProducts = Array.isArray(response.data)
                    ? response.data
                    : response.data.products || [];

                setProducts(fetchedProducts);
            } catch (error) {
                console.error("Products fetch error:", error);

                setErrorMessage(
                    "Unable to load products. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Load cart and listen for cart updates
    useEffect(() => {

        fetchCart();

        const handleCartUpdated = () => {
            fetchCart();
        };

        window.addEventListener("cartUpdated", handleCartUpdated);

        return () => {
            window.removeEventListener("cartUpdated", handleCartUpdated);
        };

    }, []);

    // Fetch discounts
    useEffect(() => {
        const fetchDiscounts = async () => {
            try {
                const response = await axios.get(
                    `${api}/api/discounts`
                );

                const data =
                    response.data.discounts ??
                    response.data.Discounts ??
                    response.data;

                setDiscounts(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error("Discount fetch error:", error);
            }
        };

        fetchDiscounts();
    }, []);

    // Filter products by category
    const filteredProducts = products.filter((product) => {
        if (!selectedCategory) return true;

        const productCategory =
            typeof product.category === "object"
                ? product.category?._id || product.category?.name
                : product.category;

        const productCategoryId = String(productCategory || "")
            .trim()
            .toLowerCase();

        const productCategoryName =
            typeof product.category === "object"
                ? String(product.category?.name || "").trim().toLowerCase()
                : "";

        const selected = String(selectedCategory).trim().toLowerCase();

        return (
            productCategoryId === selected ||
            productCategoryName === selected
        );
    });

    // Wishlist
    const toggleWishlist = async (product) => {
        const loggedInUser = localStorage.getItem("loggedInUser");

        if (!loggedInUser) {
            toast.warning("Please login to add products to your wishlist!");
            navigate("/login");
            return;
        }

        try {
            const user = JSON.parse(loggedInUser);

            if (!user._id || user._id.length !== 24) {
                toast.error("User ID is missing. Please login again.");
                return;
            }

            const isAlreadyAdded = wishlist.some(
                (item) => item._id === product._id
            );

            if (isAlreadyAdded) {
                await axios.delete(
                    `${api}/api/wishlist/${product._id}`,
                    {
                        data: {
                            userId: user._id
                        }
                    }
                );

                setWishlist((previousWishlist) =>
                    previousWishlist.filter(
                        (item) => item._id !== product._id
                    )
                );

                toast.success("Product removed from wishlist!");
            } else {
                await axios.post(
                    `${api}/api/wishlist`,
                    {
                        userId: user._id,
                        productId: product._id
                    }
                );

                setWishlist((previousWishlist) => [
                    ...previousWishlist,
                    product
                ]);

                toast.success(`${product.name} added to wishlist!`);
            }

            window.dispatchEvent(new Event("wishlistUpdated"));
        } catch (error) {
            console.error("Wishlist error:", error.response?.data || error);

            toast.error(
                error.response?.data?.message ||
                "Unable to update wishlist."
            );
        }
    };

    // Add to cart
    const addToCart = async (product) => {
        const loggedInUser = localStorage.getItem("loggedInUser");

        if (!loggedInUser) {
            toast.warning("Please login to add products to your cart!");
            navigate("/login");
            return;
        }

        try {
            const user = JSON.parse(loggedInUser);

            if (!user._id || user._id.length !== 24) {
                toast.error("User ID is missing. Please login again.");
                return;
            }

            await axios.post(
                `${api}/api/cart/add`,
                {
                    userId: user._id,
                    productId: product._id,
                    quantity: 1
                }
            );

            await fetchCart();

            window.dispatchEvent(new Event("cartUpdated"));

            toast.success(`${product.name} added to cart!`);
        } catch (error) {
            console.error("Add to cart error:", error.response?.data || error);

            toast.error(
                error.response?.data?.message ||
                "Unable to add product to cart."
            );
        }
    };

    // Update quantity
    const updateQuantity = async (productId, quantity) => {
        const loggedInUser = localStorage.getItem("loggedInUser");

        if (!loggedInUser) {
            navigate("/login");
            return;
        }

        try {
            const user = JSON.parse(loggedInUser);

            const response = await axios.put(
                `${api}/api/cart/update`,
                {
                    userId: user._id,
                    productId,
                    quantity
                }
            );

            await fetchCart();

            window.dispatchEvent(new Event("cartUpdated"));

            toast.success(response.data.message || "Quantity updated!");
        } catch (error) {
            console.error("Update quantity error:", error.response?.data || error);

            toast.error(
                error.response?.data?.message ||
                "Unable to update quantity."
            );
        }
    };

    // Remove from cart
    const removeFromCart = async (productId) => {
        const loggedInUser = localStorage.getItem("loggedInUser");

        if (!loggedInUser) {
            navigate("/login");
            return;
        }

        try {
            const user = JSON.parse(loggedInUser);

            const response = await axios.delete(
                `${api}/api/cart/remove`,
                {
                    data: {
                        userId: user._id,
                        productId
                    }
                }
            );

            await fetchCart();

            window.dispatchEvent(new Event("cartUpdated"));

            toast.success(response.data.message || "Product removed!");
        } catch (error) {
            console.error("Remove cart error:", error.response?.data || error);

            toast.error(
                error.response?.data?.message ||
                "Unable to remove product."
            );
        }
    };

    // Page heading
    const getPageTitle = () => {
        if (!selectedCategory) return "All Products";

        const matchedProduct = products.find((product) => {
            const category = product.category;

            const categoryId =
                typeof category === "object"
                    ? category?._id
                    : category;

            const categoryName =
                typeof category === "object"
                    ? category?.name
                    : "";

            return (
                String(categoryId || "").toLowerCase() ===
                selectedCategory.toLowerCase() ||
                String(categoryName || "").toLowerCase() ===
                selectedCategory.toLowerCase()
            );
        });

        if (matchedProduct) {
            const category = matchedProduct.category;

            if (typeof category === "object" && category?.name) {
                return category.name;
            }
        }

        if (/^[a-f\d]{24}$/i.test(selectedCategory)) {
            return loading ? "Loading..." : "Products";
        }

        return selectedCategory
            .replace(/-/g, " ")
            .replace(/\b\w/g, (letter) => letter.toUpperCase());
    };

    // Read product fields
    const readProductField = (product, keys) => {
        for (const key of keys) {
            const value = product?.[key];

            if (value && typeof value === "object") {
                return value.name || value.title || "";
            }

            if (
                value !== undefined &&
                value !== null &&
                String(value).trim()
            ) {
                return String(value);
            }
        }

        return "";
    };

    const uniqueValues = (keys) => [
        ...new Set(
            products
                .map((product) => readProductField(product, keys))
                .filter(Boolean)
        )
    ].sort((a, b) => a.localeCompare(b));

    const categories = uniqueValues(["category"]);
    const subcategories = uniqueValues(["subcategory", "subCategory"]);
    const ranges = uniqueValues(["productRange", "range", "product_range"]);
    const countries = uniqueValues(["countryOfOrigin", "country", "origin"]);

    // Apply filters
    const displayProducts = filteredProducts.filter((product) => {

        const searchableText = [
            product.name,
            product.description,
            readProductField(product, ["category"]),
            readProductField(product, ["subcategory", "subCategory"])
        ]
            .join(" ")
            .toLowerCase();

        const nameMatch = searchableText.includes(
            searchText.trim().toLowerCase()
        );
        const price = Number(product.price || 0);

        const minMatch = minPrice === "" || price >= Number(minPrice);
        const maxMatch = maxPrice === "" || price <= Number(maxPrice);

        const categoryName = readProductField(product, ["category"]);
        const subcategoryName = readProductField(product, ["subcategory", "subCategory"]);
        const rangeName = readProductField(product, ["productRange", "range", "product_range"]);
        const countryName = readProductField(product, ["countryOfOrigin", "country", "origin"]);

        return (
            nameMatch &&
            minMatch &&
            maxMatch &&
            (!selectedCategories.length || selectedCategories.includes(categoryName)) &&
            (!selectedSubcategories.length || selectedSubcategories.includes(subcategoryName)) &&
            (!selectedRanges.length || selectedRanges.includes(rangeName)) &&
            (!selectedCountries.length || selectedCountries.includes(countryName))
        );
    });

    const toggleValue = (value, selected, setter) => {
        setter(
            selected.includes(value)
                ? selected.filter((item) => item !== value)
                : [...selected, value]
        );
    };

    const toggleFilter = (filter) => {
        setOpenFilters((previous) => ({
            ...previous,
            [filter]: !previous[filter]
        }));
    };

    const renderFilterOptions = (items, selected, setter) =>
        items.length ? (
            items.map((item) => (
                <label
                    key={item}
                    className="flex cursor-pointer items-center gap-2 py-1.5 text-sm text-[#65445B]"
                >
                    <input
                        type="checkbox"
                        checked={selected.includes(item)}
                        onChange={() => toggleValue(item, selected, setter)}
                        className="h-4 w-4 accent-[#783B68]"
                    />
                    <span>{item}</span>
                </label>
            ))
        ) : (
            <p className="py-2 text-xs text-[#A17C96]">
                No options available
            </p>
        );

    return (
        <div className="min-h-screen bg-[#FFF7FA] text-[#45263F]">
            <Navbar />

            <section className="px-4 py-8 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-[1440px]">

                    {/* Heading and Search */}
                    <div className="mb-7 flex flex-col gap-4 border-b border-[#F0D6E5] pb-5 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#A65B88]">
                                Velmora Beauty Collection
                            </p>

                            <h1 className="text-3xl font-bold tracking-tight text-[#512B49] sm:text-4xl">
                                {getPageTitle()}
                            </h1>

                            <p className="mt-2 text-sm text-[#8A6A80]">
                                Find your everyday beauty essentials and favourites.
                            </p>
                        </div>

                        <div className="flex w-full items-center rounded-full border border-[#E8C8DA] bg-white px-4 py-3 shadow-sm md:max-w-sm">
                            <input
                                value={searchText}
                                onChange={(event) => setSearchText(event.target.value)}
                                placeholder="Search beauty products..."
                                className="w-full bg-transparent text-sm text-[#512B49] outline-none placeholder:text-[#B18BA5]"
                            />

                            <span className="text-lg text-[#783B68]">⌕</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[245px_minmax(0,1fr)]">

                        {/* Filters */}
                        <aside className="sticky top-24 h-fit rounded-2xl border border-[#F0D6E5] bg-white p-5 shadow-[0_8px_30px_rgba(120,59,104,0.06)]">
                            <div className="mb-4 flex items-center justify-between">
                                <h2 className="flex items-center gap-2 text-lg font-bold text-[#512B49]">
                                    <FaSlidersH className="text-[#A65B88]" />
                                    Filters
                                </h2>

                                <button
                                    onClick={() => {
                                        setMinPrice("");
                                        setMaxPrice("");
                                        setSelectedCategories([]);
                                        setSelectedSubcategories([]);
                                        setSelectedRanges([]);
                                        setSelectedCountries([]);
                                    }}
                                    className="text-xs font-semibold text-[#A65B88] hover:text-[#512B49]"
                                >
                                    Clear all
                                </button>
                            </div>

                            <div className="border-t border-[#F3E2EB] py-3">
                                <button
                                    onClick={() => toggleFilter("price")}
                                    className="flex w-full items-center justify-between font-semibold text-[#512B49]"
                                >
                                    Price
                                    <FaChevronDown
                                        className={`text-xs transition ${openFilters.price ? "rotate-180" : ""}`}
                                    />
                                </button>

                                {openFilters.price && (
                                    <div className="mt-3 grid grid-cols-2 gap-2">
                                        <input type="number" min="0" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="Min ₹"
                                            className="w-full rounded-lg border border-[#E8C8DA] px-2 py-2 text-sm outline-none focus:border-[#A65B88]" />

                                        <input
                                            type="number"
                                            min="0"
                                            value={maxPrice}
                                            onChange={(e) => setMaxPrice(e.target.value)}
                                            placeholder="Max ₹"
                                            className="w-full rounded-lg border border-[#E8C8DA] px-2 py-2 text-sm outline-none focus:border-[#A65B88]"
                                        />
                                    </div>
                                )}
                            </div>

                            {[
                                ["category", "Category", categories, selectedCategories, setSelectedCategories],
                                ["subcategory", "Subcategory", subcategories, selectedSubcategories, setSelectedSubcategories],
                                ["range", "Product Range", ranges, selectedRanges, setSelectedRanges],
                                ["country", "Country of Origin", countries, selectedCountries, setSelectedCountries]
                            ].map(([key, title, items, selected, setter]) => (
                                <div key={key} className="border-t border-[#F3E2EB] py-3">
                                    <button
                                        onClick={() => toggleFilter(key)}
                                        className="flex w-full items-center justify-between font-semibold text-[#512B49]"
                                    >
                                        {title}

                                        <FaChevronDown
                                            className={`text-xs transition ${openFilters[key] ? "rotate-180" : ""}`}
                                        />
                                    </button>

                                    {openFilters[key] && (
                                        <div className="mt-2 max-h-48 overflow-y-auto">
                                            {renderFilterOptions(items, selected, setter)}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </aside>

                        {/* Products */}
                        <main>
                            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                                <p className="text-sm text-[#8A6A80]">
                                    Showing{" "}
                                    <strong className="text-[#512B49]">
                                        {displayProducts.length}
                                    </strong>{" "}
                                    products
                                </p>

                                <span className="rounded-full bg-[#F8E7F0] px-3 py-1.5 text-xs font-semibold text-[#783B68]">
                                    Glow naturally with Velmora
                                </span>
                            </div>

                            {loading ? (
                                <p className="rounded-2xl bg-white py-16 text-center text-[#8A6A80]">
                                    Loading products...
                                </p>
                            ) : errorMessage ? (
                                <p className="rounded-2xl bg-white py-16 text-center text-red-500">
                                    {errorMessage}
                                </p>
                            ) : displayProducts.length === 0 ? (

                                <div className="flex min-h-[450px] flex-col items-center justify-center rounded-3xl border border-[#F0D6E5] bg-white px-6 py-12 text-center shadow-sm">

                                    {/* 404 */}
                                    <h1 className="text-8xl font-bold tracking-widest text-[#E8C8DA]">
                                        404
                                    </h1>

                                    <div className="mt-3 text-5xl">
                                        🌸
                                    </div>

                                    <h2 className="mt-5 text-2xl font-bold text-[#512B49]">
                                        Oops! No Products Found
                                    </h2>

                                    <p className="mt-3 max-w-md text-sm leading-6 text-[#9B7A90]">
                                        We couldn't find any beauty products matching
                                        "{searchText}". Try searching for something else!
                                    </p>

                                    <button
                                        onClick={() => {
                                            setSearchText("");
                                            setSearchParams({});
                                        }}
                                        className="mt-7 rounded-full bg-[#783B68] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#512B49]"
                                    >
                                        Continue Shopping
                                    </button>

                                </div>
                            ) : (
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                                    {displayProducts.map((product) => {
                                        const cartItem = cartItems.find(
                                            (item) =>
                                                String(item.product?._id || item.product) ===
                                                String(product._id)
                                        );

                                        const quantity = cartItem?.quantity || 0;

                                        const productDiscount = discounts.find((discount) => {
                                            const discountProductId =
                                                typeof discount.product === "object"
                                                    ? discount.product?._id
                                                    : discount.product;

                                            const now = new Date();

                                            return (
                                                String(discountProductId) === String(product._id) &&
                                                discount.isActive &&
                                                now >= new Date(discount.startDate) &&
                                                now <= new Date(discount.endDate)
                                            );
                                        });

                                        const discountPercentage = productDiscount
                                            ? Number(productDiscount.percentage)
                                            : 0;

                                        const originalPrice = Number(product.price || 0);

                                        const discountedPrice = productDiscount
                                            ? originalPrice -
                                            (originalPrice * discountPercentage) / 100
                                            : originalPrice;

                                        const isWishlisted = wishlist.some(
                                            (item) => item._id === product._id
                                        );

                                        return (
                                            <article
                                                key={product._id}
                                                className="group overflow-hidden rounded-2xl border border-[#F0D6E5] bg-white shadow-[0_5px_22px_rgba(120,59,104,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(120,59,104,0.13)]"
                                            >
                                                {/* Product Image */}
                                                <div
                                                    onClick={() => navigate(`/product/${product._id}`)}
                                                    className="relative h-80 cursor-pointer overflow-hidden bg-white"
                                                >
                                                    {product.image ? (
                                                        <img
                                                            src={product.image}
                                                            alt={product.name}
                                                            className="h-full w-full object-contain p-3"
                                                        />
                                                    ) : (
                                                        <div className="flex h-full items-center justify-center text-sm text-[#A17C96]">
                                                            No Image
                                                        </div>
                                                    )}


                                                    {product.isBestSeller && (
                                                        <span className="absolute left-3 top-5 inline-flex items-center gap-1.5 rounded-full border border-[#F5D98B] bg-gradient-to-r from-[#8C6415] via-[#D4A017] to-[#F5D98B] px-3.5 py-1.5 text-xs font-bold tracking-wide text-white shadow-lg shadow-yellow-900/20">
                                                            <span className="text-sm">★</span>
                                                            BEST SELLER
                                                        </span>
                                                    )}

                                                    {productDiscount && (
                                                        <span className="absolute left-3 top-3 rounded-full bg-[#783B68] px-3 py-1 text-xs font-bold text-white">
                                                            {discountPercentage}% OFF
                                                        </span>
                                                    )}

                                                    {product.stock <= 0 && (
                                                        <span className="absolute right-3 bottom-5 rounded-full bg-[#512B49] px-3 py-1 text-xs font-bold text-white">
                                                            Sold Out
                                                        </span>
                                                    )}

                                                    <button
                                                        type="button"
                                                        onClick={() => toggleWishlist(product)}
                                                        aria-label="Toggle wishlist"
                                                        className="absolute right-3 top-3 rounded-full bg-white/95 p-2.5 text-[#A65B88] shadow-md transition hover:scale-110"
                                                    >
                                                        <FaHeart
                                                            size={18}
                                                            color={isWishlisted ? "#D34B83" : "#A65B88"}
                                                        />
                                                    </button>
                                                </div>

                                                {/* Product Details */}
                                                <div className="p-4">
                                                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B0789B]">
                                                        {typeof product.category === "object"
                                                            ? product.category?.name
                                                            : product.category || "Velmora Beauty"}
                                                    </p>

                                                    <h2 className="mt-1 line-clamp-2 min-h-12 text-base font-semibold text-[#512B49]">
                                                        {product.name}
                                                    </h2>

                                                    <div className="mt-3 flex flex-wrap items-center gap-2">
                                                        {productDiscount ? (
                                                            <>
                                                                <span className="text-lg font-bold text-[#783B68]">
                                                                    ₹{discountedPrice.toFixed(2)}
                                                                </span>

                                                                <span className="text-sm text-[#A88A9D] line-through">
                                                                    ₹{originalPrice.toFixed(2)}
                                                                </span>
                                                            </>
                                                        ) : (
                                                            <span className="text-lg font-bold text-[#783B68]">
                                                                ₹{originalPrice.toFixed(2)}
                                                            </span>
                                                        )}
                                                    </div>

                                                    <p
                                                        className={`mt-1 text-xs ${product.stock > 0
                                                            ? "text-[#6B9475]"
                                                            : "text-[#B0789B]"
                                                            }`}
                                                    >
                                                        {product.stock > 0
                                                            ? "In Stock"
                                                            : "Currently unavailable"}
                                                    </p>

                                                    {quantity === 0 ? (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                product.stock > 0
                                                                    ? addToCart(product)
                                                                    : toast.info("We'll notify you when this product is available.")
                                                            }
                                                            className={`mt-4 flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition ${product.stock > 0
                                                                ? "bg-[#783B68] text-white hover:bg-[#512B49]"
                                                                : "border border-[#D9A6C5] bg-white text-[#783B68] hover:bg-[#FCEEF5]"
                                                                }`}
                                                        >
                                                            {product.stock > 0 ? (
                                                                <>
                                                                    <FaShoppingCart />
                                                                    Add to Cart
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <>
                                                                        <FaBell className="text-base" />
                                                                        Notify Me
                                                                    </>
                                                                </>
                                                            )}
                                                        </button>
                                                    ) : (
                                                        <div className="mt-3 flex items-center justify-between gap-2 rounded-full border border-[#E8C8DA] px-3 py-2">



                                                            <button
                                                                type="button"
                                                                disabled={quantity <= 1}
                                                                onClick={() =>
                                                                    updateQuantity(product._id, quantity - 1)
                                                                }
                                                                className="font-bold text-[#783B68] disabled:text-gray-300 cursor-pointer"
                                                            >
                                                                −
                                                            </button>

                                                            <span className="font-semibold text-[#512B49]">
                                                                {quantity}
                                                            </span>

                                                            <button
                                                                type="button"
                                                                disabled={
                                                                    quantity >= Math.min(5, product.stock)
                                                                }
                                                                onClick={() =>
                                                                    updateQuantity(product._id, quantity + 1)
                                                                }
                                                                className="font-bold text-[#783B68] disabled:text-gray-300 cursor-pointer"
                                                            >
                                                                +
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() => removeFromCart(product._id)}
                                                                className="ml-1 text-xs font-semibold text-[#B45B83] hover:text-red-600 transition cursor-pointer"
                                                            >
                                                                <FaTrash />
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() => navigate("/cart")}
                                                                className="mt-2 w-half rounded-full bg-[#A04478] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#783B68] cursor-pointer"
                                                            >
                                                                Go to Cart
                                                            </button>

                                                        </div>
                                                    )}
                                                </div>
                                            </article>
                                        );
                                    })}
                                </div>
                            )}
                        </main>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default Products;