
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import BackButton from "../../../components/common/backbutton";

function AddProduct({ editingProduct, categories = [], onCancelEdit }) {
    const navigate = useNavigate();
    const api = import.meta.env.VITE_API_URL;

    // Product fields
    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [description, setDescription] = useState("");

    // Main image states
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");

    // Multiple images states
    const [multipleImages, setMultipleImages] = useState([]);
    const [multiplePreviews, setMultiplePreviews] = useState([]);

    // Loading and message states
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    // Edit product data
    useEffect(() => {
        if (editingProduct) {
            setName(editingProduct.name || "");

            setCategory(
                editingProduct.category?._id ||
                editingProduct.category ||
                ""
            );

            setPrice(String(editingProduct.price ?? ""));
            setStock(String(editingProduct.stock ?? ""));
            setDescription(editingProduct.description || "");

            setImagePreview(editingProduct.image || "");

            setMultiplePreviews(editingProduct.images || []);
        } else {
            setName("");
            setCategory("");
            setPrice("");
            setStock("");
            setDescription("");
            setImagePreview("");
            setMultiplePreviews([]);
        }

        setImage(null);
        setMultipleImages([]);
        setMessage("");
    }, [editingProduct]);

    // Select main product image
    const handleImageChange = (e) => {
        const selectedImage = e.target.files?.[0];

        if (!selectedImage) return;

        if (
            !selectedImage.type.startsWith("image/") ||
            selectedImage.size > 5 * 1024 * 1024
        ) {
            setMessage("Please select a valid image under 5 MB.");
            e.target.value = "";
            return;
        }

        setImage(selectedImage);
        setImagePreview(URL.createObjectURL(selectedImage));
        setMessage("");
    };

    // Select multiple product images
    const handleMultipleImagesChange = (e) => {
        const selectedImages = Array.from(e.target.files || []);

        if (selectedImages.length > 10) {
            setMessage("You can select maximum 10 images.");
            e.target.value = "";
            return;
        }

        const validImages = selectedImages.filter(
            (file) =>
                file.type.startsWith("image/") &&
                file.size <= 5 * 1024 * 1024
        );

        if (validImages.length !== selectedImages.length) {
            setMessage("Please select valid images under 5 MB each.");
            e.target.value = "";
            return;
        }

        setMultipleImages(validImages);

        setMultiplePreviews(
            validImages.map((file) => URL.createObjectURL(file))
        );

        setMessage("");
    };

    // Save product
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        // Validation
        if (
            !name.trim() ||
            !category ||
            price === "" ||
            stock === "" ||
            !description.trim()
        ) {
            setMessage("Please fill in all required fields.");
            return;
        }

        if (
            !Number.isFinite(Number(price)) ||
            !Number.isFinite(Number(stock)) ||
            Number(price) < 0 ||
            Number(stock) < 0
        ) {
            setMessage("Please enter valid price and stock.");
            return;
        }

        if (!editingProduct && !image) {
            setMessage("Please select a main product image.");
            return;
        }

        try {
            setLoading(true);

            // Step 1: Existing main image
            let imageUrl = editingProduct?.image || "";

            // Step 2: Upload main image
            if (image) {
                const imageData = new FormData();
                imageData.append("image", image);

                const uploadResponse = await axios.post(
                    `${api}/api/upload`,
                    imageData
                );

                imageUrl = uploadResponse.data.url;

                if (!imageUrl) {
                    throw new Error("Main image upload failed.");
                }
            }

            // Step 3: Existing multiple images
            let imagesUrls = editingProduct?.images || [];

            // Step 4: Upload multiple images
            if (multipleImages.length > 0) {
                const imagesData = new FormData();

                multipleImages.forEach((file) => {
                    imagesData.append("images", file);
                });

                const multipleUploadResponse = await axios.post(
                    `${api}/api/upload/multiple`,
                    imagesData
                );

                imagesUrls = multipleUploadResponse.data.images.map(
                    (item) => item.url
                );
            }

            // Step 5: Prepare product data
            const productData = {
                name: name.trim(),
                category,
                price: Number(price),
                stock: Number(stock),
                description: description.trim(),
                image: imageUrl,
                images: imagesUrls.length > 0
                    ? imagesUrls
                    : imageUrl
                        ? [imageUrl]
                        : []
            };

            // Step 6: Add or update product
            if (editingProduct) {
                await axios.put(
                    `${api}/api/products/${editingProduct._id}`,
                    productData
                );
            } else {
                await axios.post(
                    `${api}/api/products`,
                    productData
                );
            }

            // Step 7: Navigate after success
            if (onCancelEdit) {
                onCancelEdit();
            } else {
                navigate("/admin-dashboard", {
                    state: { activePage: "Products" }
                });
            }

        } catch (error) {
            console.error("Error saving product:", error);

            setMessage(
                error.response?.data?.message ||
                error.message ||
                "Failed to save product. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    // Back button
    const handleBack = () => {
        if (onCancelEdit) {
            onCancelEdit();
        } else {
            navigate("/admin-dashboard", {
                state: { activePage: "Products" }
            });
        }
    };

    return (
        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-sm sm:p-8">

            <BackButton
                label="Back to All Products"
                onClick={handleBack}
            />

            <h2 className="text-2xl font-bold text-slate-800">
                {editingProduct ? "Edit Product" : "Add Product"}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
                Add a new product to your Velmora store.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">

                {/* Product Name */}
                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Product Name<span className="text-red-500">*</span>
                    </label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter product name"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                        required
                    />
                </div>

                {/* Category */}
                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Category<span className="text-red-500">*</span>
                    </label>

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                        required
                    >
                        <option value="">Select category</option>

                        {categories.map((item) => (
                            <option key={item._id} value={item._id}>
                                {item.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Price */}
                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Price (₹)<span className="text-red-500">*</span>
                    </label>

                    <input
                        type="number"
                        min="0"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="Enter price"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                        required
                    />
                </div>

                {/* Stock */}
                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Stock<span className="text-red-500">*</span>
                    </label>

                    <input
                        type="number"
                        min="0"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        placeholder="Enter stock quantity"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                        required
                    />
                </div>

                {/* Main Product Image */}
                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Main Product Image<span className="text-red-500">*</span>
                    </label>

                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                    {imagePreview && (
                        <div className="mt-4">
                            <p className="mb-2 text-sm font-medium text-slate-600">
                                Main Image Preview
                            </p>

                            <img
                                src={imagePreview}
                                alt="Main product"
                                className="h-40 w-40 rounded-xl border border-slate-200 object-cover"
                            />
                        </div>
                    )}
                </div>

                {/* Multiple Product Images */}
                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Additional Product Images
                    </label>

                    <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleMultipleImagesChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                    <p className="mt-2 text-xs text-slate-500">
                        Select up to 10 additional images. Maximum 5 MB each.
                    </p>

                    {multiplePreviews.length > 0 && (
                        <div className="mt-4">
                            <p className="mb-2 text-sm font-medium text-slate-600">
                                Additional Images Preview
                            </p>

                            <div className="flex flex-wrap gap-3">
                                {multiplePreviews.map((src, index) => (
                                    <img
                                        key={index}
                                        src={src}
                                        alt={`Product ${index + 1}`}
                                        className="h-24 w-24 rounded-xl border border-slate-200 object-cover"
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Description */}
                <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Description<span className="text-red-500">*</span>
                    </label>

                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Write product details"
                        rows="4"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                        required
                    />
                </div>

                {/* Error Message */}
                {message && (
                    <p className="text-sm text-red-600">
                        {message}
                    </p>
                )}

                {/* Buttons */}
                <div className="flex flex-wrap gap-3">

                    <button
                        type="submit"
                        disabled={loading}
                        className="rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading
                            ? "Saving..."
                            : editingProduct
                                ? "Update Product"
                                : "Save Product"
                        }
                    </button>

                    <button
                        type="button"
                        onClick={handleBack}
                        className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
                    >
                        Cancel
                    </button>

                </div>

            </form>
        </div>
    );
}

export default AddProduct;
