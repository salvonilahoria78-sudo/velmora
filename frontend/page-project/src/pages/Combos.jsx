
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
    FaSearch,
    FaStar,
    FaChevronDown,
    FaChevronUp,
    FaSlidersH,
    FaShoppingCart
} from "react-icons/fa";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

function Combos() {
    const api = import.meta.env.VITE_API_URL;

    const [combos, setCombos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("recommended");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [addingCombo, setAddingCombo] = useState("");
    const [cartComboIds, setCartComboIds] = useState([]);

    const [filters, setFilters] = useState({
        category: [],
        subcategory: [],
        productRange: [],
        country: []
    });

    const [open, setOpen] = useState({
        price: true,
        category: true,
        subcategory: false,
        productRange: false,
        country: false
    });

    // FETCH COMBOS
    useEffect(() => {
        axios.get(`${api}/api/combos`)
            .then(res => {
                setCombos(
                    Array.isArray(res.data)
                        ? res.data
                        : res.data.combos || []
                );
            })
            .catch(() => toast.error("Unable to load combos"))
            .finally(() => setLoading(false));
    }, [api]);

    // FETCH CART AND CHECK ALREADY ADDED COMBOS
    useEffect(() => {
        const fetchCartCombos = async () => {
            try {
                const savedUser = localStorage.getItem("loggedInUser");

                if (!savedUser) {
                    setCartComboIds([]);
                    return;
                }

                const user = JSON.parse(savedUser);

                if (!user?._id) {
                    setCartComboIds([]);
                    return;
                }

                const response = await axios.get(`${api}/api/cart/get`, {
                    params: {
                        userId: user._id
                    }
                });

                const cartCombos = response.data.cart?.combos || [];

                const ids = cartCombos
                    .filter(item => item.combo?._id && Number(item.quantity) > 0)
                    .map(item => String(item.combo._id));

                setCartComboIds(ids);

            } catch (error) {
                console.error("Combo cart fetch error:", error);
            }
        };

        fetchCartCombos();

        window.addEventListener("cartUpdated", fetchCartCombos);
        window.addEventListener("authChange", fetchCartCombos);
        window.addEventListener("storage", fetchCartCombos);

        return () => {
            window.removeEventListener("cartUpdated", fetchCartCombos);
            window.removeEventListener("authChange", fetchCartCombos);
            window.removeEventListener("storage", fetchCartCombos);
        };
    }, [api]);

    // HELPERS
    const getValue = (item, fields) => {
        for (const field of fields) {
            const value = item[field];

            if (value !== undefined && value !== null && value !== "") {
                return typeof value === "object"
                    ? value.name || value.label || ""
                    : value;
            }
        }

        return "";
    };

    const price = item => Number(item.price || 0);

    const format = value =>
        Number(value).toLocaleString("en-IN");

    const getOptions = fields => [
        ...new Set(
            combos.map(item => getValue(item, fields)).filter(Boolean)
        )
    ];

    const groups = [
        { key: "category", title: "Category", fields: ["category"] },
        { key: "subcategory", title: "Subcategory", fields: ["subcategory", "subCategory"] },
        { key: "productRange", title: "Product Range", fields: ["productRange", "range"] },
        { key: "country", title: "Country of Origin", fields: ["countryOfOrigin", "country"] }
    ];

    // FILTER HANDLER
    const toggleFilter = (key, value) => {
        setFilters(prev => ({
            ...prev,
            [key]: prev[key].includes(value)
                ? prev[key].filter(x => x !== value)
                : [...prev[key], value]
        }));
    };

    // CLEAR FILTERS
    const clearFilters = () => {
        setFilters({
            category: [],
            subcategory: [],
            productRange: [],
            country: []
        });

        setMinPrice("");
        setMaxPrice("");
        setSearch("");
        setSortBy("recommended");
    };

    // ADD COMBO TO CART
    const addComboToCart = async (combo) => {
        try {
            const userData = localStorage.getItem("loggedInUser");

            if (!userData) {
                toast.error("Please login first");
                return;
            }

            const user = JSON.parse(userData);

            if (!user?._id || user._id.length !== 24) {
                toast.error("Invalid user. Please login again.");
                return;
            }

            if (Number(combo.stock) <= 0) {
                toast.error("Combo is out of stock");
                return;
            }

            // Already added check
            if (cartComboIds.includes(String(combo._id))) {
                toast.info("This combo is already in your cart");
                return;
            }

            setAddingCombo(combo._id);

            const res = await axios.post(`${api}/api/cart/add-combo`, {
                userId: user._id,
                comboId: combo._id,
                quantity: 1
            });

            // Update button state immediately
            setCartComboIds(prev =>
                prev.includes(String(combo._id))
                    ? prev
                    : [...prev, String(combo._id)]
            );

            // Update Navbar cart count
            window.dispatchEvent(new Event("cartUpdated"));

            toast.success(res.data.message || "Combo added to cart!");

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Unable to add combo to cart"
            );
        } finally {
            setAddingCombo("");
        }
    };

    // FILTER COMBOS
    let filteredCombos = combos.filter(item => {
        const matchesSearch =
            `${item.name || ""} ${item.brand || ""}`
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesFilters = groups.every(group =>
            filters[group.key].length === 0 ||
            filters[group.key].includes(
                String(getValue(item, group.fields))
            )
        );

        return (
            matchesSearch &&
            matchesFilters &&
            (minPrice === "" || price(item) >= Number(minPrice)) &&
            (maxPrice === "" || price(item) <= Number(maxPrice))
        );
    });

    // SORT
    if (sortBy === "low") {
        filteredCombos.sort((a, b) => price(a) - price(b));
    }

    if (sortBy === "high") {
        filteredCombos.sort((a, b) => price(b) - price(a));
    }

    if (sortBy === "name") {
        filteredCombos.sort((a, b) =>
            (a.name || "").localeCompare(b.name || "")
        );
    }

    // FILTER SECTION
    const FilterSection = ({ title, id, children }) => (
        <div className="border-b border-gray-200">
            <button
                type="button"
                onClick={() =>
                    setOpen(prev => ({
                        ...prev,
                        [id]: !prev[id]
                    }))
                }
                className="w-full flex justify-between items-center py-4 text-sm font-semibold text-[#512B49]"
            >
                {title}
                {open[id] ? <FaChevronUp /> : <FaChevronDown />}
            </button>

            {open[id] && (
                <div className="pb-4">{children}</div>
            )}
        </div>
    );

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-[#FFFCFD]">

                {/* HEADER */}
                <div className="bg-gradient-to-r from-[#512B49] to-[#A65B88] text-white px-8 py-10">
                    <p className="text-xs tracking-widest">
                        VELMORA BEAUTY COLLECTION
                    </p>

                    <h1 className="text-3xl font-bold mt-3">
                        Beauty Combos
                    </h1>

                    <p className="text-sm mt-2">
                        Discover your favourite beauty combos.
                    </p>
                </div>

                <div className="flex items-start">

                    {/* SIDEBAR */}
                    <aside className="hidden md:block w-[270px] shrink-0 p-5">
                        <div className="bg-white border border-[#F1D8E6] rounded-2xl p-5 shadow-sm">

                            <div className="flex justify-between items-center mb-2">
                                <h2 className="font-bold text-lg text-[#512B49] flex gap-2 items-center">
                                    <FaSlidersH />
                                    Filters
                                </h2>

                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="text-xs text-[#A65B88] font-semibold"
                                >
                                    Clear all
                                </button>
                            </div>

                            {/* PRICE */}
                            <FilterSection title="Price" id="price">
                                <div className="grid grid-cols-2 gap-2">
                                    <input
                                        type="number"
                                        min="0"
                                        placeholder="Min ₹"
                                        value={minPrice}
                                        onChange={e => setMinPrice(e.target.value)}
                                        className="w-full min-w-0 border rounded-lg p-2 text-sm outline-none focus:border-[#A65B88]"
                                    />

                                    <input
                                        type="number"
                                        min="0"
                                        placeholder="Max ₹"
                                        value={maxPrice}
                                        onChange={e => setMaxPrice(e.target.value)}
                                        className="w-full min-w-0 border rounded-lg p-2 text-sm outline-none focus:border-[#A65B88]"
                                    />
                                </div>
                            </FilterSection>

                            {/* OTHER FILTERS */}
                            {groups.map(group => (
                                <FilterSection
                                    key={group.key}
                                    title={group.title}
                                    id={group.key}
                                >
                                    <div className="space-y-3">
                                        {getOptions(group.fields).length === 0 ? (
                                            <p className="text-xs text-gray-400">
                                                No options available
                                            </p>
                                        ) : (
                                            getOptions(group.fields).map(value => (
                                                <label
                                                    key={value}
                                                    className="flex gap-2 items-center text-sm text-gray-600 cursor-pointer"
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={filters[group.key].includes(String(value))}
                                                        onChange={() =>
                                                            toggleFilter(group.key, String(value))
                                                        }
                                                        className="accent-[#A65B88] w-4 h-4"
                                                    />
                                                    {value}
                                                </label>
                                            ))
                                        )}
                                    </div>
                                </FilterSection>
                            ))}
                        </div>
                    </aside>

                    {/* COMBOS */}
                    <main className="flex-1 min-w-0 p-5 md:p-7">

                        {/* SEARCH AND SORT */}
                        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-7">
                            <div>
                                <h2 className="text-xl font-bold text-[#512B49]">
                                    Explore Our Combos
                                </h2>

                                <p className="text-xs text-gray-500 mt-1">
                                    Showing {filteredCombos.length} combos
                                </p>
                            </div>

                            <div className="flex gap-3">
                                <div className="relative">
                                    <input
                                        placeholder="Search combos..."
                                        value={search}
                                        onChange={e => setSearch(e.target.value)}
                                        className="border rounded-lg px-3 py-2.5 pr-9 text-sm w-full outline-none focus:border-[#A65B88]"
                                    />

                                    <FaSearch className="absolute right-3 top-3 text-gray-400" />
                                </div>

                                <select
                                    value={sortBy}
                                    onChange={e => setSortBy(e.target.value)}
                                    className="border rounded-lg px-3 text-sm outline-none"
                                >
                                    <option value="recommended">Recommended</option>
                                    <option value="low">Price: Low to High</option>
                                    <option value="high">Price: High to Low</option>
                                    <option value="name">Name: A to Z</option>
                                </select>
                            </div>
                        </div>

                        {/* LOADING */}
                        {loading ? (
                            <p className="text-center py-20">
                                Loading Combos...
                            </p>
                        ) : filteredCombos.length === 0 ? (
                            <div className="text-center py-20">
                                <h2 className="font-bold text-xl">
                                    No Combos Found
                                </h2>

                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="mt-4 bg-[#A65B88] text-white px-6 py-2 rounded-lg"
                                >
                                    Clear Filters
                                </button>
                            </div>
                        ) : (

                            /* GRID */
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-stretch">
                                {filteredCombos.map(combo => {
                                    const sellingPrice = price(combo);

                                    const original = Number(
                                        combo.originalPrice || combo.mrp || sellingPrice
                                    );

                                    const discount = original > sellingPrice
                                        ? Math.round(
                                            ((original - sellingPrice) / original) * 100
                                        )
                                        : 0;

                                    const inStock = Number(combo.stock) > 0;

                                    const isAdded = cartComboIds.includes(
                                        String(combo._id)
                                    );

                                    return (
                                        <div
                                            key={combo._id}
className="bg-white border border-[#F1D8E6] rounded-2xl overflow-hidden group hover:shadow-xl transition duration-300 flex flex-col h-full min-w-0"                                        >

                                            {/* IMAGE */}
                                            <div className="relative w-full aspect-square shrink-0 bg-white overflow-hidden flex items-center justify-center">

                                                <img
                                                    src={combo.image || "https://placehold.co/400x400?text=Combo"}
                                                    alt={combo.name}
                                                    className="w-full h-full object-contain p-3 transition duration-300 group-hover:scale-105"
                                                />

                                                {discount > 0 && (
                                                    <span className="absolute top-3 left-3 bg-[#512B49] text-white text-xs font-bold px-3 py-1.5 rounded-full">
                                                        {discount}% OFF
                                                    </span>
                                                )}

                                                {!inStock && (
                                                    <span className="absolute bottom-0 left-0 w-full text-center bg-white/90 text-red-500 py-2 text-xs font-bold">
                                                        SOLD OUT
                                                    </span>
                                                )}
                                            </div>

                                            {/* DETAILS */}
                                            <div className="p-4 flex flex-col flex-1">

                                                <div className="min-h-[20px]">
                                                    {Number(combo.rating) > 0 && (
                                                        <p className="text-xs mb-2">
                                                            {combo.rating}
                                                            <FaStar className="inline text-teal-600 ml-1" />
                                                            <span className="text-gray-400">
                                                                {" "} | {combo.ratingCount || 0}
                                                            </span>
                                                        </p>
                                                    )}
                                                </div>

                                                <p className="text-xs font-semibold text-[#A65B88]">
                                                    {combo.brand || "VELMORA"}
                                                </p>

                                                <h3 className="text-sm font-semibold text-[#512B49] mt-1 line-clamp-2 min-h-[40px]">
                                                    {combo.name}
                                                </h3>

                                                {/* PRICE */}
                                                <div className="flex flex-wrap items-center gap-2 mt-3 mb-4 min-h-[28px]">
                                                    <span className="text-base font-bold text-[#512B49]">
                                                        ₹{format(sellingPrice)}
                                                    </span>

                                                    {discount > 0 && (
                                                        <>
                                                            <span className="text-sm text-gray-400 line-through">
                                                                ₹{format(original)}
                                                            </span>

                                                            <span className="text-xs font-semibold text-[#E87543]">
                                                                {discount}% OFF
                                                            </span>
                                                        </>
                                                    )}
                                                </div>

                                             
{/* ADD TO CART BUTTON */}
<button
    type="button"
    disabled={!inStock || addingCombo === combo._id}
    onClick={() => {
        if (isAdded) {
            window.location.href = "/cart";
        } else {
            addComboToCart(combo);
        }
    }}
    className={`w-full mt-auto rounded-xl py-3 text-sm font-semibold transition flex items-center justify-center gap-2
        ${
            isAdded
                ? "bg-[#512B49] hover:bg-[#A65B88] text-white"
                : "bg-[#783B68] hover:bg-[#512B49] text-white"
        }
        disabled:bg-gray-300 disabled:cursor-not-allowed
    `}
>
    <FaShoppingCart />

    {addingCombo === combo._id
        ? "Adding..."
        : !inStock
            ? "Sold Out"
            : isAdded
                ? "Go to Cart"
                : "Add to Cart"}
</button>

                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </main>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default Combos;
