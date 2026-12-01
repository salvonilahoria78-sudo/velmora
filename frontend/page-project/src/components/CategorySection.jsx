import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

// Category titles
const getCategoryTitle = (category) =>
    category.name ||
    category.title ||
    category.categoryName ||
    category.category ||
    "Beauty";


// Get category image
const getCategoryImage = (category) => {
    return (
        category.image?.secure_url ||
        category.image?.url ||
        category.imageUrl ||
        category.image ||
        category.photo ||
        category.photoUrl ||
        null
    );
};

function CategorySection() {


    const api=import.meta.env.VITE_API_URL
    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        const fetchCategories = async () => {
            try {
               

                 const response = await axios.get(
                    `${api}/api/categories`
                );

                const fetchedCategories =
                    response.data?.categories ??
                    response.data?.data?.categories ??
                    response.data?.data ??
                    response.data;

                if (Array.isArray(fetchedCategories)) {
                    setCategories(fetchedCategories);
                    setErrorMessage("");
                } else {
                    setErrorMessage("Categories data format is incorrect.");
                }
            } catch (error) {
                console.error("Error fetching categories:", error);

                setErrorMessage(
                    "Unable to load categories. Please check the backend API."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    // Navigate to products
    const handleExplore = (category) => {
        const categoryIdentifier =
            category.slug ||
            category._id ||
            category.id ||
            getCategoryTitle(category);

        navigate(
            `/Products?category=${encodeURIComponent(categoryIdentifier)}`
        );
    };

    return (
        <section
            id="categories"
            className="relative w-full overflow-hidden bg-[#fff6fb] px-4 py-14 sm:px-6 lg:px-10"
        >
            <div className="relative z-10 mx-auto max-w-[1500px]">

                {/* Heading */}
                <div className="mb-10 text-center">

                    <div className="mb-2 flex items-center justify-center gap-5">
                        <span className="h-px w-16 bg-[#eab1d0] sm:w-28 lg:w-64" />

                        <span className="text-xs font-semibold tracking-[0.25em] text-[#71365f] sm:text-base">
                            EXPLORE OUR RANGE
                        </span>

                        <span className="h-px w-16 bg-[#eab1d0] sm:w-28 lg:w-64" />
                    </div>

                    <h2 className="font-serif text-4xl font-semibold tracking-tight text-[#512744] sm:text-5xl lg:text-6xl">
                        Shop By Categories
                    </h2>

                    {/* Heart decoration */}
                    <div className="mt-3 text-3xl leading-none text-[#ec75ae]">
                        ♡
                    </div>

                </div>

                {/* Loading */}
                {loading && (
                    <div className="py-12 text-center text-[#71365f]">
                        Loading categories...
                    </div>
                )}

                {/* Error */}
                {!loading && errorMessage && (
                    <p className="rounded-xl bg-red-50 p-5 text-center text-red-600">
                        {errorMessage}
                    </p>
                )}

                {/* Empty */}
                {!loading &&
                    !errorMessage &&
                    categories.length === 0 && (
                        <p className="py-10 text-center text-gray-500">
                            No categories available yet.
                        </p>
                    )}

                {/* Category Cards */}
                {!loading &&
                    !errorMessage &&
                    categories.length > 0 && (
                        <>

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">

                                {categories.map((category) => {
                                    const title = getCategoryTitle(category);
                                    const image = getCategoryImage(category);

                                    return (
                                        <button
                                            key={
                                                category._id ||
                                                category.id ||
                                                category.slug ||
                                                title
                                            }
                                            type="button"
                                            onClick={() =>
                                                handleExplore(category)
                                            }
                                            aria-label={`Explore ${title}`}
className="group relative aspect-[1/1.05] w-full max-w-[280px] mx-auto overflow-hidden rounded-[25px] bg-[#f5d8e9] text-left shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#a04d83]"                                        >

                                            {/* Category Image */}
                                            {image ? (
                                                <img
                                                    src={image}
                                                    alt={title}
                                                    loading="lazy"
                                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                    onError={(e) => {
                                                        e.currentTarget.style.display =
                                                            "none";
                                                    }}
                                                />
                                            ) : (
                                                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#f9c9e0] to-[#dcb8df]">
                                                    <span className="text-6xl">
                                                        🌸
                                                    </span>
                                                </div>
                                            )}

                                            {/* Bottom Gradient */}
                                            <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#3b1937]/80 via-[#3b1937]/30 to-transparent" />

                                            {/* Category Name */}
                                            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-5 sm:p-4 lg:p-5">

                                                <span className="font-serif text-2xl font-semibold text-white drop-shadow-md sm:text-xl lg:text-2xl">
                                                    {title}
                                                </span>

                                                {/* Arrow Button */}
                                                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-2xl text-[#743765] shadow-md transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#f9d7e9]">
                                                    →
                                                </span>

                                            </div>

                                        </button>
                                    );
                                })}

                            </div>

                            {/* View All Products */}
                            <div className="relative mt-12 flex justify-center">

                                <button
                                    type="button"
                                    onClick={() => navigate("/Products")}
                                    className="inline-flex items-center justify-center gap-4 rounded-full bg-gradient-to-r from-[#773c70] to-[#8b477e] px-10 py-4 font-serif text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:px-12 sm:text-xl"
                                >
                                    View All Products

                                    <span className="text-2xl">
                                        →
                                    </span>

                                </button>

                            </div>

                        </>
                    )}

            </div>
        </section>
    );
}

export default CategorySection;