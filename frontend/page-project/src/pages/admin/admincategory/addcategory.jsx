import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddCategory({ editingCategory, onCancelEdit }) {

    const navigate = useNavigate();

    // API URL
    const api = (import.meta.env.VITE_API_URL || "http://localhost:5000")
        .replace(/\/$/, "");

    const [name, setName] = useState("");
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    // Load existing category data when editing
    useEffect(() => {

        if (editingCategory) {
            setName(editingCategory.name || "");
        } else {
            setName("");
        }

        setImage(null);
        setMessage("");

    }, [editingCategory]);

    // Add or update category
    const handleSubmit = async (e) => {

        e.preventDefault();
        setMessage("");

        if (!name.trim()) {
            setMessage("Please enter category name.");
            return;
        }

        if (!editingCategory && !image) {
            setMessage("Please select a category image.");
            return;
        }

        try {

            setLoading(true);

            // Keep existing image while editing
            let imageUrl = editingCategory?.image || "";

            // Upload image to Cloudinary
            if (image) {

                const formData = new FormData();

                formData.append("image", image);

                const uploadResponse = await axios.post(
                    `${api}/api/upload`,
                    formData
                );

                imageUrl = uploadResponse.data.url;

                if (!imageUrl) {
                    throw new Error("Image upload failed.");
                }
            }

            // Category data
            const categoryData = {
                name: name.trim(),
                image: imageUrl,
            };

            // Update existing category
            if (editingCategory) {

                await axios.put(
                    `${api}/api/categories/${editingCategory._id}`,
                    categoryData
                );

            } else {

                // Create new category
                await axios.post(
                    `${api}/api/categories`,
                    categoryData
                );
            }

            // Reset form
            setName("");
            setImage(null);

            // Navigate to Categories page
            navigate("/admin-dashboard", {
                state: {
                    activePage: "Categories",
                },
            });

        } catch (error) {

            console.error(
                "Error saving category:",
                error.response?.data || error.message
            );

            setMessage(
                error.response?.data?.message ||
                error.message ||
                "Failed to save category. Please try again."
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-sm sm:p-8">

            <h2 className="text-2xl font-bold text-slate-800">
                {editingCategory ? "Edit Category" : "Add Category"}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
                Add a category name and image to your Velmora store.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">

                {/* Category Name */}
                <div>

                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Category Name
                    </label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter category name"
                        required
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                    />

                </div>

                {/* Category Image */}
                <div>

                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Category Image
                    </label>

                    <input
                        type="file"
                        accept="image/*"
                        required={!editingCategory}
                        onChange={(e) =>
                            setImage(e.target.files?.[0] || null)
                        }
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                    {image && (
                        <p className="mt-2 text-sm text-green-600">
                            Selected: {image.name}
                        </p>
                    )}

                    {/* Existing Image Preview */}
                    {!image && editingCategory?.image && (

                        <div className="mt-3">

                            <p className="mb-2 text-sm text-slate-500">
                                Current Image:
                            </p>

                            <img
                                src={editingCategory.image}
                                alt={editingCategory.name || "Category"}
                                className="h-28 w-28 rounded-xl object-cover"
                            />

                        </div>

                    )}

                </div>

                {/* Success or Error Message */}
                {message && (

                    <p className="text-sm text-purple-700" role="alert">
                        {message}
                    </p>

                )}

                {/* Save Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className="rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                >

                    {loading
                        ? "Saving..."
                        : editingCategory
                            ? "Update Category"
                            : "Save Category"
                    }

                </button>

                {/* Back Button */}
                <button
                    type="button"
                    onClick={() => {

                        if (onCancelEdit) {
                            onCancelEdit();
                        }

                        navigate("/admin-dashboard", {
                            state: {
                                activePage: "Categories",
                            },
                        });

                    }}
                    className="ml-2 rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                    ← Back
                </button>

            </form>

        </div>

    );
}

export default AddCategory;