import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import ActionButtons from "../../../components/common/actionbutton";

function CategoriesPage() {
    const navigate = useNavigate();

    // API URL
    const api = (import.meta.env.VITE_API_URL || "http://localhost:5000")
        .replace(/\/$/, "");

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch all categories
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                setLoading(true);

                const response = await axios.get(
                    `${api}/api/categories`
                );

                console.log("Categories API Response:", response.data);

                const categoryData = Array.isArray(response.data)
                    ? response.data
                    : response.data.categories || [];

                setCategories(categoryData);

            } catch (error) {
                console.error(
                    "Error fetching categories:",
                    error.response?.data || error.message
                );

                toast.error("Failed to load categories.");
                setCategories([]);

            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, [api]);

    // Open category in edit mode
    const handleEditCategory = (category) => {
        navigate("/admin-dashboard", {
            state: {
                activePage: "AddCategory",
                editingCategory: category,
            },
        });
    };

    // Show delete confirmation
    const handleDeleteCategory = (category) => {
        toast(
            ({ closeToast }) => (
                <div>
                    <p className="mb-3 font-semibold text-slate-800">
                        Delete "{category.name}"?
                    </p>

                    <div className="flex gap-2">
                        <button
                            onClick={() => {
                                closeToast();
                                deleteCategory(category);
                            }}
                            className="rounded-md bg-red-600 px-3 py-1.5 text-sm font-semibold text-white"
                        >
                            Yes, Delete
                        </button>

                        <button
                            onClick={closeToast}
                            className="rounded-md bg-slate-200 px-3 py-1.5 text-sm font-semibold text-slate-700"
                        >
                            No, Cancel
                        </button>
                    </div>
                </div>
            ),
            {
                autoClose: false,
                closeOnClick: false,
                closeButton: true,
            }
        );
    };

    // Delete category
    const deleteCategory = async (category) => {
        try {
            await axios.delete(
                `${api}/api/categories/${category._id}`
            );

            setCategories((previousCategories) =>
                previousCategories.filter(
                    (item) => item._id !== category._id
                )
            );

            toast.success("Category deleted successfully!");

        } catch (error) {
            console.error(
                "Error deleting category:",
                error.response?.data || error.message
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to delete category."
            );
        }
    };

    return (
        <div className="rounded-2xl bg-white p-6 shadow-sm">

            {/* Page heading and Add Category button */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h2 className="text-2xl font-bold text-slate-800">
                        Categories
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage your store categories.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() =>
                        navigate("/admin-dashboard", {
                            state: { activePage: "AddCategory" },
                        })
                    }
                    className="rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-700"
                >
                    + Add Category
                </button>

            </div>

            {/* Loading state */}
            {loading ? (
                <p className="py-8 text-center text-slate-500">
                    Loading categories...
                </p>

            ) : categories.length === 0 ? (
                <p className="py-8 text-center text-slate-500">
                    No categories found.
                </p>

            ) : (

                /* Category cards */
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">

                    {categories.map((category) => (

                        <div
                            key={category._id}
                            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                        >

                            {/* Category image */}
                            <div className="flex h-44 items-center justify-center bg-purple-50">

                                {category.image ? (
                                    <img
                                        src={category.image}
                                        alt={category.name}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="text-center text-purple-500">
                                        <div className="text-4xl">
                                            🛍️
                                        </div>

                                        <p className="mt-2 text-sm">
                                            Category Image
                                        </p>
                                    </div>
                                )}

                            </div>

                            {/* Category name and actions */}
                            <div className="p-5">

                                <h3 className="text-lg font-bold text-slate-800">
                                    {category.name}
                                </h3>

                                <div className="mt-5 flex gap-3 border-t border-slate-100 pt-4">

                                    <ActionButtons
                                        onEdit={() =>
                                            handleEditCategory(category)
                                        }
                                        onDelete={() =>
                                            handleDeleteCategory(category)
                                        }
                                    />

                                </div>

                            </div>

                        </div>

                    ))}

                </div>
            )}

        </div>
    );
}

export default CategoriesPage;