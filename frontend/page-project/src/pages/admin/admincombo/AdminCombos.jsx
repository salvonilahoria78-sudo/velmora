
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";
import { FaTrash, FaPercent } from "react-icons/fa";
import BackButton from "../../../components/common/backbutton";

function AdminCombos({ onCancel, onSuccess }) {
    const api = import.meta.env.VITE_API_URL;
    const location = useLocation();
    const navigate = useNavigate();

    const editingCombo = location.state?.combo;
    const isEdit = Boolean(editingCombo);

    const [products, setProducts] = useState([]);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");
    const [selectedProducts, setSelectedProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    // FETCH PRODUCTS
    useEffect(() => {
        axios.get(`${api}/api/products`)
            .then(res => {
                const data = res.data.products || res.data;
                setProducts(Array.isArray(data) ? data : []);
            })
            .catch(() => toast.error("Products load nahi hue"));
    }, [api]);

    // EDIT COMBO
    useEffect(() => {
        if (!editingCombo) return;

        setName(editingCombo.name || "");
        setDescription(editingCombo.description || "");
        setPrice(String(editingCombo.price ?? ""));
        setStock(String(editingCombo.stock ?? ""));
        setImagePreview(editingCombo.image || "");

        setSelectedProducts(
            (editingCombo.products || []).map(item => ({
                product: String(item.product?._id || item.product || ""),
                quantity: Number(item.quantity || 1)
            }))
        );
    }, [editingCombo]);

    // IMAGE UPLOAD PREVIEW
    const handleImage = e => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast.error("Please select a valid image");
            return;
        }

        setImage(file);
        setImagePreview(URL.createObjectURL(file));
    };

    // SELECT PRODUCT
    const handleProductSelect = id => {
        if (!id) return;

        if (selectedProducts.some(item => item.product === id)) {
            toast.info("Product already selected");
            return;
        }

        setSelectedProducts(prev => [
            ...prev,
            { product: id, quantity: 1 }
        ]);
    };

    // REMOVE PRODUCT
    const handleRemove = id => {
        setSelectedProducts(prev =>
            prev.filter(item => item.product !== id)
        );
    };

    // CHANGE QUANTITY
    const handleQuantity = (id, value) => {
        setSelectedProducts(prev =>
            prev.map(item =>
                item.product === id
                    ? { ...item, quantity: Number(value) }
                    : item
            )
        );
    };

    // ORIGINAL PRICE AUTOMATIC
    const originalPrice = selectedProducts.reduce((total, item) => {
        const product = products.find(p => p._id === item.product);

        return total + Number(product?.price || 0) * item.quantity;
    }, 0);

    // SELLING PRICE
    const sellingPrice = Number(price || 0);

    // DISCOUNT
    const discountPercentage =
        originalPrice > sellingPrice && sellingPrice > 0
            ? Math.round(
                ((originalPrice - sellingPrice) / originalPrice) * 100
            )
            : 0;

    const savedAmount = originalPrice - sellingPrice;

    // SUBMIT FORM
    const handleSubmit = async e => {
        e.preventDefault();

        if (!name.trim() || !description.trim()) {
            return toast.error("Please fill all required fields");
        }

        if (!selectedProducts.length) {
            return toast.error("Select at least one product");
        }

        if (originalPrice <= 0) {
            return toast.error("Invalid original price");
        }

        if (!price || sellingPrice <= 0 || sellingPrice > originalPrice) {
            return toast.error("Selling price must be less than or equal to original price");
        }

        if (selectedProducts.some(item =>
            !Number.isInteger(item.quantity) || item.quantity < 1
        )) {
            return toast.error("Quantity must be at least 1");
        }

        if (stock !== "" && Number(stock) < 0) {
            return toast.error("Invalid stock");
        }

        if (!isEdit && !image) {
            return toast.error("Please select combo image");
        }

        try {
            setLoading(true);

            const token = localStorage.getItem("token");
            let imageUrl = editingCombo?.image || "";

            // IMAGE UPLOAD
            if (image) {
                const formData = new FormData();
                formData.append("image", image);

                const res = await axios.post(
                    `${api}/api/upload`,
                    formData
                );

                imageUrl = res.data.url;

                if (!imageUrl) {
                    throw new Error("Image upload failed");
                }
            }

            // COMBO DATA
            const comboData = {
                name: name.trim(),
                description: description.trim(),
                originalPrice: Number(originalPrice),
                price: sellingPrice,
                image: imageUrl,
                stock: Number(stock || 0),
                products: selectedProducts
            };

            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };

            // ADD OR UPDATE
            if (isEdit) {
                await axios.put(
                    `${api}/api/combos/update/${editingCombo._id}`,
                    comboData,
                    config
                );

                toast.success("Combo updated successfully!");
            } else {
                await axios.post(
                    `${api}/api/combos/add`,
                    comboData,
                    config
                );

                toast.success("Combo added successfully!");
            }

            if (onSuccess) {
                onSuccess();
            } else {
                navigate("/admin/combos");
            }

        } catch (error) {
            console.error("Combo Error:", error);

            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#FFF7FA] p-4 sm:p-6">
            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-5 sm:p-8">

                <BackButton />

                <h1 className="text-2xl font-bold text-[#512B49] mb-2">
                    {isEdit ? "Update Combo" : "Add New Combo"}
                </h1>

                <p className="text-sm text-gray-500 mb-7">
                    Create special beauty combos for Velmora customers.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* NAME */}
                    <div>
                        <label className="block font-medium text-[#512B49] mb-2">
                            Combo Name *
                        </label>

                        <input
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder="Enter combo name"
                            className="w-full border border-pink-200 rounded-xl p-3 outline-none focus:border-[#A65B88]"
                            required
                        />
                    </div>

                    {/* DESCRIPTION */}
                    <div>
                        <label className="block font-medium text-[#512B49] mb-2">
                            Description *
                        </label>

                        <textarea
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            rows="3"
                            placeholder="Enter combo description"
                            className="w-full border border-pink-200 rounded-xl p-3 outline-none focus:border-[#A65B88]"
                            required
                        />
                    </div>

                    {/* IMAGE */}
                    <div>
                        <label className="block font-medium text-[#512B49] mb-2">
                            Combo Image *
                        </label>

                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImage}
                            className="w-full border border-pink-200 rounded-xl p-3"
                            required={!isEdit}
                        />

                        {imagePreview && (
                            <img
                                src={imagePreview}
                                alt="Combo"
                                className="w-40 h-40 mt-4 object-cover rounded-xl border"
                            />
                        )}
                    </div>

                    {/* SELECT PRODUCTS */}
                    <div>
                        <label className="block font-medium text-[#512B49] mb-2">
                            Select Products *
                        </label>

                        <select
                            value=""
                            onChange={e => handleProductSelect(e.target.value)}
                            className="w-full border border-pink-200 rounded-xl p-3"
                        >
                            <option value="">-- Select Product --</option>

                            {products.map(product => (
                                <option
                                    key={product._id}
                                    value={product._id}
                                    disabled={selectedProducts.some(
                                        item => item.product === product._id
                                    )}
                                >
                                    {product.name} - ₹{product.price}
                                </option>
                            ))}
                        </select>

                        <div className="space-y-3 mt-4">
                            {selectedProducts.map(item => {
                                const product = products.find(
                                    p => p._id === item.product
                                );

                                if (!product) return null;

                                return (
                                    <div
                                        key={item.product}
                                        className="flex items-center gap-3 border border-pink-100 rounded-xl p-3"
                                    >
                                        <div className="flex-1">
                                            <p className="font-semibold text-[#512B49]">
                                                {product.name}
                                            </p>

                                            <p className="text-sm text-gray-500">
                                                ₹{product.price}
                                            </p>
                                        </div>

                                        <input
                                            type="number"
                                            min="1"
                                            value={item.quantity}
                                            onChange={e =>
                                                handleQuantity(
                                                    item.product,
                                                    e.target.value
                                                )
                                            }
                                            className="w-20 border rounded-lg p-2"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleRemove(item.product)
                                            }
                                            className="text-red-500 p-2"
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* ORIGINAL PRICE */}
                    <div className="bg-pink-50 border border-pink-200 rounded-xl p-5">
                        <label className="font-semibold text-[#512B49]">
                            Original Price (Automatic)
                        </label>

                        <p className="text-2xl font-bold text-gray-500 mt-2">
                            ₹{originalPrice.toLocaleString("en-IN")}
                        </p>

                        <p className="text-xs text-gray-500 mt-2">
                            Total price of selected products × quantity.
                        </p>
                    </div>

                    {/* SELLING PRICE */}
                    <div>
                        <label className="block font-semibold text-[#512B49] mb-2">
                            Combo Selling Price (₹) *
                        </label>

                        <input
                            type="number"
                            min="1"
                            max={originalPrice || undefined}
                            value={price}
                            onChange={e => setPrice(e.target.value)}
                            placeholder="Enter discounted price"
                            className="w-full border border-pink-200 rounded-xl p-3 outline-none focus:border-[#A65B88]"
                            required
                        />
                    </div>

                    {/* DISCOUNT PREVIEW */}
                    {discountPercentage > 0 && (
                        <div className="bg-green-50 border border-green-200 rounded-xl p-5">
                            <div className="flex items-center gap-2 text-green-700 font-bold">
                                <FaPercent />
                                {discountPercentage}% OFF
                            </div>

                            <div className="flex flex-wrap gap-3 items-center mt-3">
                                <span className="text-gray-400 line-through">
                                    ₹{originalPrice.toLocaleString("en-IN")}
                                </span>

                                <span className="text-xl font-bold text-[#512B49]">
                                    ₹{sellingPrice.toLocaleString("en-IN")}
                                </span>
                            </div>

                            <p className="text-sm text-green-700 mt-2">
                                Customer saves ₹{savedAmount.toLocaleString("en-IN")}
                            </p>
                        </div>
                    )}

                    {/* STOCK */}
                    <div>
                        <label className="block font-medium text-[#512B49] mb-2">
                            Combo Stock
                        </label>

                        <input
                            type="number"
                            min="0"
                            value={stock}
                            onChange={e => setStock(e.target.value)}
                            placeholder="Enter stock"
                            className="w-full border border-pink-200 rounded-xl p-3"
                        />
                    </div>

                    {/* BUTTONS */}
                    <div className="flex gap-3 flex-wrap">
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-[#512B49] text-white px-7 py-3 rounded-xl hover:bg-[#783B68] disabled:opacity-50"
                        >
                            {loading
                                ? "Please Wait..."
                                : isEdit
                                    ? "Update Combo"
                                    : "Add Combo"}
                        </button>

                        <button
                            type="button"
                            onClick={onCancel || (() => navigate("/admin/combos"))}
                            className="border border-gray-300 px-7 py-3 rounded-xl"
                        >
                            Cancel
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default AdminCombos;
