
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import ActionButtons from "../../../components/common/actionbutton";

function ProductsPage({ onAddProduct, onEditProduct }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
const api = import.meta.env.VITE_API_URL;
    // Saare products fetch karna
    const fetchProducts = async () => {
        try {
            setLoading(true);

            const response = await axios.get(
                `${api}/api/products`
            );

            // API se products ki list lena
            const data = response.data;
            setProducts(Array.isArray(data) ? data : data.products || []);
        } catch (error) {
            console.error("Error fetching products:", error);
            setMessage("Products load nahi ho paaye.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Product delete karna

    // Product delete karna
    const handleDelete = (productId) => {
        toast(
            ({ closeToast }) => (
                <div>
                    <p className="font-semibold mb-3">
                        are you sure to delete this?
                    </p>

                    <div className="flex gap-2">
                        <button
                            onClick={async () => {
                                try {
                                    await axios.delete(
                                        `${api}/api/products/${productId}`
                                    );

                                    setProducts((previousProducts) =>
                                        previousProducts.filter(
                                            (product) => product._id !== productId
                                        )
                                    );

                                    toast.success("Product deleted successfully! 🗑️");
                                } catch (error) {
                                    toast.error(
                                        error.response?.data?.message ||
                                        "Product delete nahi ho paaya."
                                    );
                                }

                                closeToast();
                            }}
                            className="bg-red-600 text-white px-3 py-1 rounded"
                        >
                            Yes, Delete
                        </button>

                        <button
                            onClick={closeToast}
                            className="bg-gray-300 text-black px-3 py-1 rounded"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            ),
            {
                autoClose: false,
                closeOnClick: false,
            }
        );
    };


    if (loading) {
        return <p className="p-6">Loading products...</p>;
    }

    return (
        <div className="p-6">
            <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-800">
                    All Products
                </h2>

                <button
                    onClick={onAddProduct}
                    className="rounded-lg bg-purple-600 px-4 py-2 text-white hover:bg-purple-700 cursor-pointer"
                >
                    + Add Product
                </button>
            </div>

            {message && (
                <p className="mb-4 text-red-600">{message}</p>
            )}

            {products.length === 0 ? (
                <p className="text-slate-500">No products found.</p>
            ) : (
                <div className="overflow-x-auto rounded-xl bg-white shadow">
                    <table className="w-full text-left">
                        <thead className="bg-purple-100">
                            <tr>
                                <th className="p-4">Image</th>
                                <th className="p-4">Name</th>
                                <th className="p-4">Category</th>
                                <th className="p-4">Price</th>
                                <th className="p-4">Stock</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {products.map((product) => (
                                <tr
                                    key={product._id}
                                    className="border-t"
                                >
                                    <td className="p-4">
                                        {product.image ? (
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="h-14 w-14 rounded-lg object-cover"
                                            />
                                        ) : (
                                            <span>No image</span>
                                        )}
                                    </td>

                                    <td className="p-4">
                                        {product.name}
                                    </td>

                                    <td className="p-4">
                                        {typeof product.category === "object"
                                            ? product.category?.name
                                            : product.category}
                                    </td>

                                    <td className="p-4">
                                        ₹{product.price}
                                    </td>

                                    <td className="p-4">
                                        {product.stock}
                                    </td>

                                    <td className="p-4">
                                        <div className="flex gap-2">
                                            <ActionButtons
                                                onEdit={() => onEditProduct(product)}
                                                onDelete={() => handleDelete(product._id)}
                                            />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default ProductsPage;

