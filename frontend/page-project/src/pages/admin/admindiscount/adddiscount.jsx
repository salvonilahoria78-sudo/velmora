import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function AddDiscount({ editingDiscount, onCancelEdit }) {
    const [products, setProducts] = useState([]);
    const [productsLoading, setProductsLoading] = useState(true);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const api = import.meta.env.VITE_API_URL;

    const [formData, setFormData] = useState({
        name: "",
        product: "",
        percentage: "",
        startDate: "",
        endDate: "",
        isActive: true,
    });

    // Current date and time
    const getCurrentDateTime = () => {
        const now = new Date();
        return new Date(
            now.getTime() - now.getTimezoneOffset() * 60000
        ).toISOString().slice(0, 16);
    };

    const [currentDateTime, setCurrentDateTime] = useState(
        getCurrentDateTime
    );

    // Keep current time updated
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentDateTime(getCurrentDateTime());
        }, 30000);

        return () => clearInterval(timer);
    }, []);

    // Minimum End Date: one minute after Start Date
    const minEndDateTime = formData.startDate
        ? new Date(
              new Date(formData.startDate).getTime() + 60000 -
              new Date(formData.startDate).getTimezoneOffset() * 60000
          ).toISOString().slice(0, 16)
        : currentDateTime;

    // Fetch Products
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get(
                    `${api}/api/products`
                );

                const data =
                    response.data.products ??
                    response.data.Products ??
                    response.data;

                setProducts(Array.isArray(data) ? data : []);
            } catch (err) {
                console.error("Products fetch error:", err);
                setError("Products load nahi ho paaye.");
            } finally {
                setProductsLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Fetch Categories
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await axios.get(
                    `${api}/api/categories`
                );

                const data =
                    response.data.categories ??
                    response.data.Categories ??
                    response.data;

                setCategories(Array.isArray(data) ? data : []);
            } catch (err) {
                console.error("Categories fetch error:", err);
            }
        };

        fetchCategories();
    }, []);

    // Edit mode: fill existing discount details
    useEffect(() => {
        if (editingDiscount) {
            const productId =
                typeof editingDiscount.product === "object"
                    ? editingDiscount.product?._id || ""
                    : editingDiscount.product || "";

            const selectedProduct = products.find(
                (product) => String(product._id) === String(productId)
            );

            const categoryId = selectedProduct
                ? typeof selectedProduct.category === "object"
                    ? selectedProduct.category?._id
                    : selectedProduct.category
                : "";

            const toDateTimeLocal = (date) => {
                if (!date) return "";

                const d = new Date(date);
                if (Number.isNaN(d.getTime())) return "";

                return new Date(
                    d.getTime() - d.getTimezoneOffset() * 60000
                ).toISOString().slice(0, 16);
            };

            setSelectedCategory(String(categoryId || ""));

            setFormData({
                name: editingDiscount.name || "",
                product: String(productId),
                percentage: editingDiscount.percentage ?? "",
                startDate: toDateTimeLocal(editingDiscount.startDate),
                endDate: toDateTimeLocal(editingDiscount.endDate),
                isActive: editingDiscount.isActive ?? true,
            });
        } else {
            setSelectedCategory("");
            setFormData({
                name: "",
                product: "",
                percentage: "",
                startDate: "",
                endDate: "",
                isActive: true,
            });
        }

        setError("");
    }, [editingDiscount, products]);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => {
            const updatedData = {
                ...prev,
                [name]: type === "checkbox" ? checked : value,
            };

            if (name === "startDate") {
                if (
                    updatedData.endDate &&
                    new Date(updatedData.endDate) <= new Date(value)
                ) {
                    updatedData.endDate = "";
                }
            }

            return updatedData;
        });
    };

    // Back button
    const handleBack = () => {
        if (typeof onCancelEdit === "function") {
            onCancelEdit();
        }
    };

    // Add or Update Discount
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const percentage = Number(formData.percentage);
        const startDate = new Date(formData.startDate);
        const endDate = new Date(formData.endDate);
        const now = new Date();

        if (
            !formData.name.trim() ||
            !formData.product ||
            !formData.startDate ||
            !formData.endDate ||
            formData.percentage === ""
        ) {
            setError("Please fill all required fields.");
            return;
        }

        if (!Number.isFinite(percentage) || percentage < 1 || percentage > 100) {
            setError("Discount percentage 1 se 100 ke beech honi chahiye.");
            return;
        }

        if (startDate < now) {
            setError("Start date aur time current time se pehle nahi ho sakta.");
            return;
        }

        if (endDate <= startDate) {
            setError("End date, start date se kam-se-kam 1 minute aage honi chahiye.");
            return;
        }

        try {
            setLoading(true);

            const payload = {
                ...formData,
                name: formData.name.trim(),
                percentage,
                startDate: startDate.toISOString(),
                endDate: endDate.toISOString(),
            };

            if (editingDiscount?._id) {
                await axios.put(
                    `${api}/api/discounts/${editingDiscount._id}`,
                    payload
                );
                toast.success("Discount successfully updated!");
            } else {
                await axios.post(
                    `${api}/api/discounts`,
                    payload
                );
                toast.success("Discount successfully added!");
            }

            handleBack();
        } catch (err) {
            console.error("Save discount error:", err);

            const message =
                err.response?.data?.message ||
                "Discount could not be saved.";

            setError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 disabled:cursor-not-allowed disabled:bg-gray-100";

    const labelClass = "mb-1.5 block text-sm font-semibold text-gray-700";

    const selectedProduct = products.find(
        (product) => String(product._id) === String(formData.product)
    );

    const originalPrice = Number(selectedProduct?.price || 0);
    const discountAmount =
        (originalPrice * Number(formData.percentage || 0)) / 100;
    const finalPrice = originalPrice - discountAmount;

    return (
        <div className="min-h-full w-full bg-gray-50 p-4 sm:p-6">
            <div className="mx-auto max-w-5xl">
                {/* Heading */}
                <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-[#272757]">
                            {editingDiscount ? "Edit Discount" : "Add Discount"}
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            {editingDiscount
                                ? "Update your existing discount details."
                                : "Create a new discount for your product."}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleBack}
                        disabled={loading}
                        className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-purple-200 bg-white px-4 py-2 text-sm font-semibold text-purple-700 hover:bg-purple-50 disabled:opacity-50 sm:self-auto"
                    >
                        <span className="text-lg">←</span>
                        Back to Discounts
                    </button>
                </div>

                {/* Form Card */}
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                    <div className="border-b border-purple-100 bg-purple-50/70 px-5 py-4 sm:px-6">
                        <h3 className="font-semibold text-[#272757]">
                            Discount Details
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                            Enter the information below to manage your promotion.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="p-5 sm:p-6">
                        {error && (
                            <div
                                role="alert"
                                className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                            >
                                {error}
                            </div>
                        )}

                        <div className="grid grid-cols-1 gap-x-5 gap-y-4 md:grid-cols-2">
                            {/* Discount Name */}
                            <div>
                                <label htmlFor="discount-name" className={labelClass}>
                                    Discount Name *
                                </label>
                                <input
                                    id="discount-name"
                                    type="text"
                                    name="name"
                                    placeholder="e.g. Diwali Sale"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className={inputClass}
                                    required
                                />
                            </div>

                            {/* Category */}
                            <div>
                                <label htmlFor="discount-category" className={labelClass}>
                                    Select Category *
                                </label>
                                <select
                                    id="discount-category"
                                    value={selectedCategory}
                                    onChange={(e) => {
                                        setSelectedCategory(e.target.value);
                                        setFormData((prev) => ({
                                            ...prev,
                                            product: "",
                                        }));
                                    }}
                                    className={inputClass}
                                    required
                                >
                                    <option value="">Select Category</option>
                                    {categories.map((category) => (
                                        <option key={category._id} value={category._id}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Product */}
                            <div>
                                <label htmlFor="discount-product" className={labelClass}>
                                    Select Product *
                                </label>
                                <select
                                    id="discount-product"
                                    name="product"
                                    value={formData.product}
                                    onChange={handleChange}
                                    className={inputClass}
                                    disabled={productsLoading}
                                    required
                                >
                                    <option value="">
                                        {productsLoading
                                            ? "Loading products..."
                                            : "Select a product"}
                                    </option>

                                    {products
                                        .filter((product) => {
                                            const categoryId =
                                                typeof product.category === "object"
                                                    ? product.category?._id
                                                    : product.category;

                                            return (
                                                String(categoryId) ===
                                                String(selectedCategory)
                                            );
                                        })
                                        .map((product) => (
                                            <option key={product._id} value={product._id}>
                                                {product.name}
                                            </option>
                                        ))}
                                </select>

                                {!productsLoading && products.length === 0 && (
                                    <p className="mt-1 text-xs text-red-500">
                                        No products available. Please add a product first.
                                    </p>
                                )}
                            </div>

                            {/* Original Price */}
                            {selectedProduct && (
                                <div className="rounded-xl border border-purple-200 bg-purple-50 p-3">
                                    <h3 className="mb-2 text-sm font-semibold text-[#272757]">
                                        Product Details
                                    </h3>
                                    <label className={labelClass}>
                                        Original Price (₹)
                                    </label>
                                    <input
                                        type="number"
                                        value={originalPrice}
                                        readOnly
                                        className={inputClass}
                                    />
                                </div>
                            )}

                            {/* Percentage */}
                            <div>
                                <label htmlFor="discount-percentage" className={labelClass}>
                                    Discount Percentage *
                                </label>
                                <div className="relative">
                                    <input
                                        id="discount-percentage"
                                        type="number"
                                        name="percentage"
                                        placeholder="Enter percentage"
                                        min="1"
                                        max="100"
                                        value={formData.percentage}
                                        onChange={handleChange}
                                        className={`${inputClass} pr-10`}
                                        required
                                    />
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 font-semibold text-gray-500">
                                        %
                                    </span>
                                </div>
                                <p className="mt-1 text-xs text-gray-400">
                                    Enter a value between 1 and 100.
                                </p>
                            </div>

                            {/* Discount Price Details */}
                            {selectedProduct && (
                                <div className="rounded-xl border border-purple-200 bg-purple-50 p-3">
                                    <h3 className="mb-2 text-sm font-semibold text-[#272757]">
                                        Discount Price Details
                                    </h3>
                                    <div className="space-y-3">
                                        <div>
                                            <label className={labelClass}>
                                                Discount Amount (₹)
                                            </label>
                                            <input
                                                type="number"
                                                value={discountAmount.toFixed(2)}
                                                readOnly
                                                className={inputClass}
                                            />
                                        </div>
                                        <div>
                                            <label className={labelClass}>
                                                Final Price (₹)
                                            </label>
                                            <input
                                                type="number"
                                                value={finalPrice.toFixed(2)}
                                                readOnly
                                                className={inputClass}
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Start Date */}
                            <div>
                                <label htmlFor="discount-start-date" className={labelClass}>
                                    Start Date *
                                </label>
                                <input
                                    id="discount-start-date"
                                    type="datetime-local"
                                    name="startDate"
                                    value={formData.startDate}
                                    onChange={handleChange}
                                    min={currentDateTime}
                                    className={inputClass}
                                    required
                                />
                            </div>

                            {/* End Date */}
                            <div>
                                <label htmlFor="discount-end-date" className={labelClass}>
                                    End Date *
                                </label>
                                <input
                                    id="discount-end-date"
                                    type="datetime-local"
                                    name="endDate"
                                    value={formData.endDate}
                                    onChange={handleChange}
                                    min={minEndDateTime}
                                    className={inputClass}
                                    required
                                />
                            </div>

                            {/* Active */}
                            <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-3 py-3">
                                <label
                                    htmlFor="discount-active"
                                    className="flex cursor-pointer items-center gap-3"
                                >
                                    <input
                                        id="discount-active"
                                        type="checkbox"
                                        name="isActive"
                                        checked={formData.isActive}
                                        onChange={handleChange}
                                        className="h-4 w-4 cursor-pointer accent-purple-600"
                                    />
                                    <span>
                                        <span className="block text-sm font-semibold text-gray-700">
                                            Active Discount
                                        </span>
                                        <span className="mt-1 block text-xs text-gray-500">
                                            Enable or disable this discount.
                                        </span>
                                    </span>
                                </label>
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="mt-6 flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={handleBack}
                                disabled={loading}
                                className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={loading || productsLoading}
                                className="rounded-lg bg-purple-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading
                                    ? "Saving..."
                                    : editingDiscount
                                      ? "Update Discount"
                                      : "Save Discount"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default AddDiscount;
