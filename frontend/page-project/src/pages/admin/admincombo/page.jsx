
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

function ComboPage() {
    const api = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();

    const [combos, setCombos] = useState([]);

    useEffect(() => {
        fetchCombos();
    }, []);

    const fetchCombos = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await axios.get(
                `${api}/api/combos/admin/all`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCombos(res.data.combos || []);

        } catch (error) {
            toast.error("Combos load nahi hue");
        }
    };

    // Add Combo
    const handleAdd = () => {
        navigate("/admin/add-combo");
    };

    // Edit Combo
    const handleEdit = (combo) => {
        navigate("/admin/add-combo", {
            state: {
                combo: combo
            }
        });
    };

    // Delete Combo
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this combo?")) {
            return;
        }

        try {
            const token = localStorage.getItem("token");

            await axios.delete(
                `${api}/api/combos/delete/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            toast.success("Combo deleted successfully!");
            fetchCombos();

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Combo delete nahi hua"
            );
        }
    };

    return (
        <div className="min-h-screen bg-[#FFF7FA] p-6">

            <div className="max-w-6xl mx-auto">

                <div className="flex justify-between items-center mb-6">

                    <h1 className="text-2xl font-bold text-[#512B49]">
                        Manage Combos
                    </h1>

                    <button
                        onClick={handleAdd}
                        className="flex items-center gap-2 bg-[#512B49] text-white px-5 py-3 rounded-lg hover:bg-[#783B68]"
                    >
                        <FaPlus />
                        Add Combo
                    </button>

                </div>

                <div className="bg-white rounded-xl shadow overflow-x-auto">

                    <table className="w-full text-left">

                        <thead className="bg-[#FCE7F3]">
                            <tr>
                                <th className="p-4">Image</th>
                                <th className="p-4">Combo Name</th>
                                <th className="p-4">Products</th>
                                <th className="p-4">Price</th>
                                <th className="p-4">Stock</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {combos.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="p-6 text-center">
                                        No combos found
                                    </td>
                                </tr>
                            ) : (
                                combos.map(combo => (
                                    <tr key={combo._id} className="border-t">

                                        <td className="p-4">
                                            {combo.image ? (
                                                <img
                                                    src={combo.image}
                                                    alt={combo.name}
                                                    className="w-16 h-16 object-cover rounded"
                                                />
                                            ) : (
                                                "No Image"
                                            )}
                                        </td>

                                        <td className="p-4 font-medium">
                                            {combo.name}
                                        </td>

                                        <td className="p-4">
                                            {combo.products?.map((item, index) => (
                                                <div key={item._id || index}>
                                                    {item.product?.name || "Product"} × {item.quantity}
                                                </div>
                                            ))}
                                        </td>

                                        <td className="p-4">
                                            ₹{combo.price}
                                        </td>

                                        <td className="p-4">
                                            {combo.stock}
                                        </td>

                                        <td className="p-4">
                                            <div className="flex gap-2">

                                                <button
                                                    onClick={() => handleEdit(combo)}
                                                    className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600"
                                                    title="Edit Combo"
                                                >
                                                    <FaEdit />
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(combo._id)}
                                                    className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600"
                                                    title="Delete Combo"
                                                >
                                                    <FaTrash />
                                                </button>

                                            </div>
                                        </td>

                                    </tr>
                                ))
                            )}

                        </tbody>
                    </table>

                </div>
            </div>
        </div>
    );
}

export default ComboPage;
