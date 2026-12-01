
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import BackButton from "../../../components/common/backbutton";

const api = import.meta.env.VITE_API_URL;

function AddCoupon() {
    const navigate = useNavigate();
    const location = useLocation();

    const editCoupon = location.state?.coupon;

    const today = new Date().toLocaleDateString("en-CA");

    const [formData, setFormData] = useState({
        couponCode: "",
        couponType: "",
        festivalName: "",
        customerType: "firstOrder",
        discountType: "percentage",
        discountValue: "",
        minOrderValue: "",
        maxOrderValue: "",
        startDate: today,
        endDate: "",
        usageLimit: 100,
        perUserLimit: 1,
        isActive: true
    });

    // EDIT DATA
    useEffect(() => {
        if (editCoupon) {
            setFormData({
                couponCode: editCoupon.couponCode || "",
                couponType: editCoupon.couponType || "",
                festivalName: editCoupon.festivalName || "",
                customerType: editCoupon.customerType || "firstOrder",
                discountType: editCoupon.discountType || "percentage",
                discountValue: editCoupon.discountValue || "",
                minOrderValue: editCoupon.minOrderValue ?? "",
                maxOrderValue: editCoupon.maxOrderValue ?? "",
                startDate: editCoupon.startDate
                    ? editCoupon.startDate.slice(0, 10)
                    : today,
                endDate: editCoupon.endDate
                    ? editCoupon.endDate.slice(0, 10)
                    : "",
                usageLimit: editCoupon.usageLimit || 100,
                perUserLimit: editCoupon.perUserLimit || 1,
                isActive: editCoupon.isActive ?? true
            });
        }
    }, [editCoupon]);

    // HANDLE INPUT
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
             ...(name === "couponType" &&
            value !== "Festival" && { festivalName: "" }),


            ...(name === "startDate" &&
                prev.endDate < value && { endDate: "" })
        }));
    };

    // SUBMIT FORM
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !formData.couponCode ||
            !formData.couponType ||
            !formData.discountValue ||
            !formData.startDate ||
            !formData.endDate
        ) {
            toast.error("Please fill all required fields");
            return;
        }

        if (formData.startDate < today) {
            toast.error("Start date cannot be in the past");
            return;
        }

        if (formData.endDate < today) {
            toast.error("End date cannot be in the past");
            return;
        }

        if (formData.endDate < formData.startDate) {
            toast.error("End date cannot be before start date");
            return;
        }

if (
    formData.couponType === "Festival" &&
    !formData.festivalName.trim()
) {
    toast.error("Please enter festival name");
    return;
}
        if (
            formData.maxOrderValue !== "" &&
            Number(formData.maxOrderValue) < Number(formData.minOrderValue)
        ) {
            toast.error("Maximum order value cannot be less than minimum order value");
            return;
        }

        const payload = {
            ...formData,
            couponCode: formData.couponCode.toUpperCase().trim(),
            discountValue: Number(formData.discountValue),
            minOrderValue: Number(formData.minOrderValue || 0),
            maxOrderValue:
                formData.maxOrderValue === ""
                    ? null
                    : Number(formData.maxOrderValue),
            usageLimit: Number(formData.usageLimit),
            perUserLimit: Number(formData.perUserLimit)
        };

        try {
            if (editCoupon) {
                await axios.put(`${API}/${editCoupon._id}`, payload);
                toast.success("Coupon updated successfully");
            } else {
                await axios.post(`${API}/add`, payload);
                toast.success("Coupon added successfully");
            }

            navigate("/admin-dashboard", {
                state: { activePage: "Coupons" }
            });

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Something went wrong"
            );
        }
    };

    return (
        <div className="p-6">

            <div className="bg-white rounded-2xl shadow-lg p-6 max-w-4xl mx-auto">

                <div className="flex items-center justify-between mb-6">

                    <h1 className="text-2xl font-bold text-[#272757]">
                        {editCoupon ? "Edit Coupon" : "Add New Coupon"}
                    </h1>

                    <BackButton onClick={() => navigate("/admin-dashboard", {
                        state: { activePage: "Coupons" }
                    })} />
                </div>
                <p className="text-gray-500 mb-6">
                    Manage your Velmora store coupons
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        {/* COUPON CODE */}
                        <div>
                            <label className="block mb-2 font-medium ">
                                Coupon Code <span className="text-red-500">*</span>
                            </label>

                            <input
                                type="text"
                                name="couponCode"
                                value={formData.couponCode}
                                onChange={handleChange}
                                placeholder="Example: FIRST20"
                                required
                                className="w-full border rounded-lg p-3 outline-none focus:border-[#272757]"
                            />
                        </div>

                        {/* COUPON TYPE */}
                        <div>
                            <label className="block mb-2 font-medium">
                                Coupon Type *
                            </label>

                            <select
                                name="couponType"
                                value={formData.couponType}
                                onChange={handleChange}
                                required
                                className="w-full border rounded-lg p-3"
                            >
                                <option value="">Select Coupon Type</option>
                                <option value="Welcome">Welcome</option>
                                <option value="Special">Special</option>
                                <option value="Festival">Festival</option>
                            </select>
                        </div>
                        {/* FESTIVAL NAME */}
{formData.couponType === "Festival" && (
    <div>
        <label className="block mb-2 font-medium">
            Festival Name *
        </label>

        <input
            type="text"
            name="festivalName"
            value={formData.festivalName}
            onChange={handleChange}
            placeholder="Example: Diwali, Holi, Christmas"
            required
            className="w-full border rounded-lg p-3 outline-none focus:border-[#272757]"
        />
    </div>
)}

                        {/* CUSTOMER TYPE */}
                        <div>
                            <label className="block mb-2 font-medium">
                                Customer Type *
                            </label>

                            <select
                                name="customerType"
                                value={formData.customerType}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                            >
                                <option value="firstOrder">First Order</option>
                                <option value="secondOrder">Second Order</option>
                                <option value="thirdOrder">Third Order</option>
                                <option value="allCustomers">All Customers</option>
                            </select>
                        </div>

                        {/* DISCOUNT TYPE */}
                        <div>
                            <label className="block mb-2 font-medium">
                                Discount Type *
                            </label>

                            <select
                                name="discountType"
                                value={formData.discountType}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                            >
                                <option value="percentage">Percentage (%)</option>
                                <option value="fixed">Fixed Amount (₹)</option>
                            </select>
                        </div>

                        {/* DISCOUNT VALUE */}
                        <div>
                            <label className="block mb-2 font-medium">
                                Discount Value *
                            </label>

                            <input
                                type="number"
                                name="discountValue"
                                value={formData.discountValue}
                                onChange={handleChange}
                                min="1"
                                required
                                placeholder="Enter discount"
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        {/* MIN ORDER */}
                        <div>
                            <label className="block mb-2 font-medium">
                                Minimum Order Value (₹)
                            </label>

                            <input
                                type="number"
                                name="minOrderValue"
                                value={formData.minOrderValue}
                                onChange={handleChange}
                                min="0"
                                placeholder="Minimum shopping amount"
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        {/* MAX ORDER */}
                        <div>
                            <label className="block mb-2 font-medium">
                                Maximum Order Value (₹)
                            </label>

                            <input
                                type="number"
                                name="maxOrderValue"
                                value={formData.maxOrderValue}
                                onChange={handleChange}
                                min="0"
                                placeholder="Maximum shopping amount"
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        {/* START DATE */}
                        <div>
                            <label className="block mb-2 font-medium">
                                Start Date *
                            </label>

                            <input
                                type="date"
                                name="startDate"
                                min={today}
                                value={formData.startDate}
                                onChange={handleChange}
                                required
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        {/* END DATE */}
                        <div>
                            <label className="block mb-2 font-medium">
                                End Date *
                            </label>

                            <input
                                type="date"
                                name="endDate"
                                min={formData.startDate || today}
                                value={formData.endDate}
                                onChange={handleChange}
                                required
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        {/* USAGE LIMIT */}
                        <div>
                            <label className="block mb-2 font-medium">
                                Total Usage Limit *
                            </label>

                            <input
                                type="number"
                                name="usageLimit"
                                value={formData.usageLimit}
                                onChange={handleChange}
                                min="1"
                                required
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        {/* PER USER LIMIT */}
                        <div>
                            <label className="block mb-2 font-medium">
                                Per User Limit *
                            </label>

                            <input
                                type="number"
                                name="perUserLimit"
                                value={formData.perUserLimit}
                                onChange={handleChange}
                                min="1"
                                required
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                    </div>

                    {/* ACTIVE STATUS */}
                    <div className="mt-6 flex items-center gap-3">

                        <input
                            type="checkbox"
                            name="isActive"
                            checked={formData.isActive}
                            onChange={handleChange}
                            className="w-4 h-4"
                        />

                        <label className="font-medium">
                            Active Coupon
                        </label>

                    </div>

                    {/* BUTTONS */}
                    <div className="flex gap-4 mt-8">

                        <button
                            type="submit"
                            className="bg-[#272757] text-white px-6 py-3 rounded-lg hover:bg-[#3b3b7a]"
                        >
                            {editCoupon ? "Update Coupon" : "Add Coupon"}
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/admin-dashboard", {
                                state: { activePage: "Coupons" }
                            })}
                            className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg"
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default AddCoupon;
