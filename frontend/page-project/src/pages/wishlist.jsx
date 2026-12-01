import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaShoppingBag, FaTrash } from "react-icons/fa";
import axios from "axios";

import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import BackButton from "../components/common/backbutton";


function Wishlist() {
    const api=import.meta.env.VITE_API_URL
    const [wishlist, setWishlist] = useState([]);

    // Load wishlist from backend
    useEffect(() => {
        const fetchWishlist = async () => {
            try {
                const loggedInUser = localStorage.getItem("loggedInUser");

                if (!loggedInUser) {
                    setWishlist([]);
                    return;
                }

                const user = JSON.parse(loggedInUser);

                if (!user._id) {
                    setWishlist([]);
                    return;
                }

                const response = await axios.get(
                    `${api}/api/wishlist`,
                    {
                        params: {
                            userId: user._id
                        }
                    }
                );

                console.log("Wishlist products:", response.data.products);
                setWishlist(response.data.products || []);

            } catch (error) {
                console.error(
                    "Fetch wishlist error:",
                    error.response?.data || error
                );
            }
        };

        fetchWishlist();
    }, []);

    // Remove product from wishlist
    const removeFromWishlist = async (productId) => {
        try {
            const loggedInUser = localStorage.getItem("loggedInUser");

            if (!loggedInUser) {
                setWishlist([]);
                return;
            }

            const user = JSON.parse(loggedInUser);

            if (!user._id) {
                return;
            }

            await axios.delete(
                `${api}/api/wishlist/${productId}`,
                {
                    data: {
                        userId: user._id
                    }
                }
            );

            setWishlist((previousWishlist) =>
                previousWishlist.filter(
                    (product) => product._id !== productId
                )
            );

        } catch (error) {
            console.error(
                "Remove wishlist error:",
                error.response?.data || error
            );
        }
    };

    return (
        <div className="min-h-screen bg-[#FFF7FA] text-[#512B49]">

            <Navbar />
           
           

            <section className="mx-auto min-h-[60vh] max-w-7xl px-5 py-12 sm:px-8">

                {/* Heading */}
                  <BackButton/>
                <div className="mb-12 text-center">
                     

                    <div className="mb-4 flex justify-center">
                         
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FCE7F3]">
                            <FaHeart
                                size={30}
                                className="text-[#A04478]"
                            />
                        </div>
                    </div>
                      

                    <h1 className="text-3xl font-bold text-[#512B49] sm:text-4xl">
                        My Wishlist
                    </h1>

                    <p className="mt-3 text-sm text-[#8A6A80] sm:text-base">
                        Your favourite products, all in one place.
                    </p>

                    <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-[#A04478] to-[#8651A8]"></div>

                </div>

                {/* Empty Wishlist */}
                {wishlist.length === 0 ? (

                    <div className="rounded-3xl border border-[#F0D6E5] bg-white px-5 py-16 text-center shadow-sm">

                        <div className="mb-5 flex justify-center">
                            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#FCE7F3]">
                                <FaHeart
                                    size={45}
                                    className="text-[#D8A5C1]"
                                />
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-[#512B49]">
                            Your Wishlist is Empty
                        </h2>

                        <p className="mt-3 text-[#8A6A80]">
                            Save your favourite products here!
                        </p>

                        <Link
                            to="/products"
                            className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#A04478] to-[#8651A8] px-7 py-3 font-semibold text-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                        >
                            <FaShoppingBag size={18} />
                            Explore Products
                        </Link>

                    </div>

                ) : (

                    <>

                        {/* Wishlist Count */}
                        <div className="mb-7 flex items-center justify-between">

                            <p className="text-sm font-medium text-[#8A6A80]">
                                {wishlist.length} favourite product
                                {wishlist.length !== 1 ? "s" : ""}
                            </p>

                            <div className="h-1 w-16 rounded-full bg-[#E8C5D9]"></div>

                        </div>

                        {/* Products */}
                        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

                            {wishlist.map((product) => (

                                <div
                                    key={product._id}
                                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#F0D6E5] bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                                >

                                    {/* Product Image */}
                                    <div className="relative overflow-hidden bg-[#FCE7F3]">

                                        {product.image ? (

                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                                            />

                                        ) : (

                                            <div className="flex h-64 items-center justify-center text-[#A04478]">
                                                No Image
                                            </div>

                                        )}

                                        {/* Remove Heart */}
                                        <button
                                            type="button"
                                            onClick={() =>
                                                removeFromWishlist(product._id)
                                            }
                                            aria-label="Remove from wishlist"
                                            title="Remove from wishlist"
                                            className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#A04478] shadow-md transition duration-300 hover:scale-110 hover:bg-[#A04478] hover:text-white"
                                        >
                                            <FaHeart
                                                size={19}
                                                fill="currentColor"
                                            />
                                        </button>

                                    </div>

                                    {/* Product Details */}
                                    <div className="flex flex-1 flex-col p-5">

                                        <p className="text-sm font-medium text-[#A04478]">
                                            {typeof product.category === "object"
                                                ? product.category?.name
                                                : product.category || ""}
                                        </p>

                                        <h2 className="mt-2 min-h-[3.5rem] text-lg font-semibold text-[#512B49]">
                                            {product.name}
                                        </h2>

                                        <p className="mt-3 text-xl font-bold text-[#783B68]">
                                            ₹{product.price}
                                        </p>

                                        {/* Remove Button */}
                                        <button
                                            type="button"
                                            onClick={() =>
                                                removeFromWishlist(product._id)
                                            }
                                            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#E8C5D9] bg-[#FFF7FA] py-3 text-sm font-semibold text-[#A04478] transition duration-300 hover:border-[#A04478] hover:bg-[#A04478] hover:text-white"
                                        >
                                            <FaTrash size={15} />
                                            Remove from Wishlist
                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </>

                )}

            </section>

            <Footer />

        </div>
    );
}

export default Wishlist;