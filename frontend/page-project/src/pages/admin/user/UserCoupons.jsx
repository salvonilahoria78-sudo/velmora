import { useEffect, useState } from "react";
import axios from "axios";
import { FaCopy, FaTicketAlt } from "react-icons/fa";
import { toast } from "react-toastify";
import BackButton from "../../../components/common/backbutton";

const API = `${import.meta.env.VITE_API_URL}/api/coupons`;

function UserCoupons() {
    const api = import.meta.env.VITE_API_URL;

    const [coupons, setCoupons] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCoupons();
    }, []);

    // FETCH AVAILABLE COUPONS
    const fetchCoupons = async () => {
        try {
            const storedUser = localStorage.getItem("loggedInUser");
            const token = localStorage.getItem("token");

            if (!storedUser || !token) {
                setCoupons([]);
                toast.error("Please login first");
                return;
            }

            let user;

            try {
                user = JSON.parse(storedUser);
            } catch {
                user = storedUser;
            }

            const userId =
                typeof user === "string"
                    ? user
                    : user?._id ||
                      user?.id ||
                      user?.user?._id ||
                      user?.user?.id;

            if (!userId) {
                setCoupons([]);
                toast.error("User ID not found");
                return;
            }

            const response = await axios.get(
                `${API}/available/${userId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCoupons(response.data.coupons || []);

        } catch (error) {

            console.log(
                "Coupon Fetch Error:",
                error.response?.data || error.message
            );

            setCoupons([]);

            toast.error(
                error.response?.data?.message ||
                "Unable to load coupons"
            );

        } finally {
            setLoading(false);
        }
    };


    // COPY COUPON CODE
    const copyCoupon = async (code) => {
        try {
            await navigator.clipboard.writeText(code);
            toast.success("Coupon code copied!");
        } catch {
            toast.error("Unable to copy coupon code");
        }
    };


    return (

        <section className="py-16 px-5 md:px-12 bg-[#FFF7FA]">

            <div className="max-w-7xl mx-auto">

                {/* HEADING */}

                <div className="text-center mb-10">

                    <BackButton />

                    <p className="text-[#A65B88] uppercase tracking-[3px] text-sm font-semibold">
                        Special Offers
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold text-[#45263F] mt-3">
                        Exclusive Beauty Deals
                    </h2>

                    <p className="text-gray-500 mt-3">
                        Enjoy special discounts on your favourite beauty products.
                    </p>

                </div>


                {/* LOADING */}

                {loading ? (

                    <p className="text-center text-[#A65B88]">
                        Loading coupons...
                    </p>

                ) : coupons.length === 0 ? (

                    <div className="text-center py-10">

                        <FaTicketAlt className="text-5xl text-[#A65B88] mx-auto mb-4" />

                        <h3 className="text-xl font-semibold text-[#45263F]">
                            No Coupons Available
                        </h3>

                        <p className="text-gray-500 mt-2">
                            Stay tuned for exciting beauty offers!
                        </p>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                        {coupons.map((coupon) => (

                            <div
                                key={coupon._id}
                                className="bg-white rounded-2xl shadow-md border border-pink-100 overflow-hidden hover:shadow-xl transition duration-300"
                            >

                                {/* CARD TOP */}

                                <div className="bg-gradient-to-r from-[#A65B88] to-[#783B68] p-5 text-white">

                                    <p className="text-sm opacity-90">
                                        VELMORA BEAUTY
                                    </p>

                                    <h3 className="text-3xl font-bold mt-2">

                                        {coupon.discountType === "percentage"
                                            ? `${coupon.discountValue}% OFF`
                                            : `₹${coupon.discountValue} OFF`}

                                    </h3>

                                    <p className="text-sm mt-2">
                                        Special Beauty Offer
                                    </p>

                                </div>


                                {/* CARD BODY */}

                                <div className="p-5">

                                    <p className="text-gray-500 text-sm">
                                        Coupon Code
                                    </p>

                                    <div className="flex items-center justify-between mt-2 bg-[#FFF7FA] border border-dashed border-[#A65B88] rounded-lg p-3">

                                        <span className="font-bold text-[#783B68] tracking-wider">
                                            {coupon.couponCode}
                                        </span>

                                        <button
                                            onClick={() => copyCoupon(coupon.couponCode)}
                                            className="text-[#A65B88] hover:text-[#783B68]"
                                            title="Copy Coupon"
                                        >
                                            <FaCopy size={18} />
                                        </button>

                                    </div>


                                    <div className="mt-4 space-y-2 text-sm text-gray-600">

                                        <p>
                                            Minimum Order:

                                            <span className="font-semibold text-[#45263F] ml-1">
                                                ₹{coupon.minOrderValue || 0}
                                            </span>
                                        </p>

                                        <p>
                                            Valid Till:

                                            <span className="font-semibold text-[#45263F] ml-1">
                                                {coupon.endDate
                                                    ? new Date(coupon.endDate).toLocaleDateString("en-IN")
                                                    : "No expiry date"}
                                            </span>
                                        </p>

                                    </div>


                                    <button
                                        onClick={() => copyCoupon(coupon.couponCode)}
                                        className="w-full mt-5 bg-[#A65B88] hover:bg-[#783B68] text-white py-3 rounded-lg font-semibold transition"
                                    >
                                        COPY COUPON CODE
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </section>

    );

}

export default UserCoupons;