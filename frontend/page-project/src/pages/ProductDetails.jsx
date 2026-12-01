
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaShoppingCart, FaHeart, FaArrowLeft } from "react-icons/fa";
import { toast } from "react-toastify";
import Navbar from "../components/navbar";

function ProductDetails() {
    const api = import.meta.env.VITE_API_URL;
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [selectedImage, setSelectedImage] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [isAddedToCart, setIsAddedToCart] = useState(false);
    const [isAddedToWishlist, setIsAddedToWishlist] = useState(false);
    const [busy, setBusy] = useState("");

    // Fetch Product
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`${api}/api/products`);
                const products = Array.isArray(res.data)
                    ? res.data
                    : res.data.products || [];

                const item = products.find(p => p._id === id);

                if (item) {
                    setProduct(item);
                    setSelectedImage(item.image || "");
                } else {
                    toast.error("Product not found");
                }
            } catch (error) {
                toast.error("Failed to load product");
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [api, id]);
    

    // Multiple Images
    const images = product
        ? [...new Set([product.image, ...(product.images || [])].filter(Boolean))]
        : [];

    // Add to Cart
    const handleAddToCart = async () => {
        if (isAddedToCart) return navigate("/cart");
        if (busy) return;

        try {
            const user = JSON.parse(localStorage.getItem("loggedInUser"));

            if (!user?._id) {
                toast.info("Please login first");
                return navigate("/login");
            }

            setBusy("cart");

            await axios.post(`${api}/api/cart/add`, {
                userId: user._id,
                productId: product._id,
                quantity
            });

            setIsAddedToCart(true);
            toast.success("Product added to cart!");
            window.dispatchEvent(new Event("cartUpdated"));

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to add product"
            );
        } finally {
            setBusy("");
        }
    };

    // Add to Wishlist
    const handleWishlist = async () => {
        if (isAddedToWishlist || busy) return;

        try {
            const user = JSON.parse(localStorage.getItem("loggedInUser"));

            if (!user?._id) {
                toast.info("Please login first");
                return navigate("/login");
            }

            setBusy("wishlist");

            await axios.post(`${api}/api/wishlist`, {
                userId: user._id,
                productId: product._id
            });

            setIsAddedToWishlist(true);
            toast.success("Added to wishlist!");
            window.dispatchEvent(new Event("wishlistUpdated"));

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to add wishlist"
            );
        } finally {
            setBusy("");
        }
    };

    // Loading
    if (loading) {
        return (
            <>
                <Navbar />

                <div className="flex min-h-screen items-center justify-center bg-[#FFF7FA] text-[#783B68]">
                    Loading product...
                </div>
            </>
        );
    }

    // Product Not Found
    if (!product) {
        return (
            <>
                <Navbar />

                <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#FFF7FA]">
                    <h2 className="text-xl font-semibold text-[#512B49]">
                        Product not found
                    </h2>

                    <button
                        onClick={() => navigate(-1)}
                        className="rounded-lg bg-[#783B68] px-5 py-2 text-white"
                    >
                        Go Back
                    </button>
                </div>
            </>
        );
    }

    // Main Product Details
    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-[#FFF7FA] px-4 py-8 md:px-10">

                <button
                    onClick={() => navigate(-1)}
                    className="mb-7 flex items-center gap-2 text-[#783B68]"
                >
                    <FaArrowLeft />
                    Back to Products
                </button>

                <div className="mx-auto grid max-w-6xl gap-10 rounded-2xl bg-white p-5 shadow-sm md:grid-cols-2 md:p-8">

                    {/* Product Images */}
                    <div>
                        <div className="flex h-[350px] items-center justify-center overflow-hidden rounded-xl bg-[#FFF7FA] md:h-[450px]">
                            {selectedImage ? (
                                <img
                                    src={selectedImage}
                                    alt={product.name}
                                    className="h-full w-full object-contain p-4"
                                />
                            ) : (
                                <p className="text-gray-400">
                                    No Image Available
                                </p>
                            )}
                        </div>

                        {/* Image Thumbnails */}
                        <div className="mt-4 flex flex-wrap gap-3">
                            {images.map((image, index) => (
                                <button
                                    key={index}
                                    onClick={() => setSelectedImage(image)}
                                    className={`h-20 w-20 overflow-hidden rounded-lg border-2 ${
                                        selectedImage === image
                                            ? "border-[#783B68]"
                                            : "border-gray-200"
                                    }`}
                                >
                                    <img
                                        src={image}
                                        alt={`${product.name} ${index + 1}`}
                                        className="h-full w-full object-contain p-1"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Information */}
                    <div className="flex flex-col">

                        <p className="mb-2 text-sm uppercase tracking-wider text-[#A65B88]">
                            {product.category?.name || "Beauty Collection"}
                        </p>

                        <h1 className="text-2xl font-bold text-[#512B49] md:text-3xl">
                            {product.name}
                        </h1>

                        <p className="mt-5 text-3xl font-bold text-[#783B68]">
                            ₹{product.price}
                        </p>

                        {/* Stock */}
                        <p
                            className={`mt-4 text-sm font-semibold ${
                                product.stock > 0
                                    ? "text-green-600"
                                    : "text-red-500"
                            }`}
                        >
                            {product.stock > 0
                                ? `In Stock (${product.stock} available)`
                                : "Out of Stock"}
                        </p>

                        {/* Description */}
                        <div className="mt-6 border-t border-gray-100 pt-5">
                            <h3 className="mb-2 text-lg font-semibold text-[#512B49]">
                                Product Description
                            </h3>

                            <p className="whitespace-pre-line leading-7 text-gray-600">
                                {product.description || "No description available."}
                            </p>
                        </div>

                        {/* Quantity */}
                        {product.stock > 0 && (
                            <div className="mt-6">
                                <p className="mb-2 font-semibold text-[#512B49]">
                                    Quantity
                                </p>

                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={() =>
                                            setQuantity(q => Math.max(1, q - 1))
                                        }
                                        className="h-9 w-9 rounded border"
                                    >
                                        -
                                    </button>

                                    <span className="font-semibold">
                                        {quantity}
                                    </span>

                                    <button
                                        onClick={() =>
                                            setQuantity(q =>
                                                Math.min(5, product.stock, q + 1)
                                            )
                                        }
                                        className="h-9 w-9 rounded border"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Cart and Wishlist Buttons */}
                        <div className="mt-8 flex flex-wrap gap-3">

                            <button
                                onClick={handleAddToCart}
                                disabled={product.stock <= 0 || busy !== ""}
                                className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-5 py-3 font-semibold text-white ${
                                    isAddedToCart
                                        ? "bg-green-600"
                                        : "bg-[#783B68] hover:bg-[#512B49]"
                                } disabled:bg-gray-400`}
                            >
                                <FaShoppingCart />

                                {busy === "cart"
                                    ? "Adding..."
                                    : isAddedToCart
                                    ? "Go to Cart ✓"
                                    : "Add to Cart"}
                            </button>

                            <button
                                onClick={handleWishlist}
                                disabled={busy !== "" || isAddedToWishlist}
                                className={`flex items-center justify-center gap-2 rounded-lg border px-5 py-3 font-semibold ${
                                    isAddedToWishlist
                                        ? "border-green-600 bg-green-600 text-white"
                                        : "border-[#783B68] text-[#783B68] hover:bg-[#FFF7FA]"
                                }`}
                            >
                                <FaHeart />

                                {busy === "wishlist"
                                    ? "Adding..."
                                    : isAddedToWishlist
                                    ? "Added to Wishlist ✓"
                                    : "Add to Wishlist"}
                            </button>

                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ProductDetails;
