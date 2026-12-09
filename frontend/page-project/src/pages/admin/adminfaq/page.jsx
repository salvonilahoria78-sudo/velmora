import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaPencilAlt, FaTrash, FaQuestionCircle } from "react-icons/fa";
import { toast } from "react-toastify";
const api = import.meta.env.VITE_API_URL;



function AdminFAQ() {
const [faqs, setFaqs] = useState([]);
const [loading, setLoading] = useState(true);
const navigate = useNavigate();
const API = `${api}/api/faqs`;

const fetchFaqs = async () => {
    try {
const response = await axios.get(API);
        setFaqs(
            Array.isArray(response.data)
                ? response.data
                : response.data.faqs || []
        );
    } catch (error) {
        console.error("Error fetching FAQs:", error);
        toast.error("Failed to load FAQs.");
    } finally {
        setLoading(false);
    }
};

useEffect(() => {
    fetchFaqs();
}, []);

const handleDeleteFaq = async (id) => {
    const confirmed = window.confirm(
        "Are you sure you want to delete this FAQ?"
    );

    if (!confirmed) return;

    try {
        const token = localStorage.getItem("token");

        await axios.delete(`${API}/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        setFaqs((previousFaqs) =>
            previousFaqs.filter((faq) => faq._id !== id)
        );

        toast.success("FAQ deleted successfully!");
    } catch (error) {
        toast.error(
            error.response?.data?.message || "Failed to delete FAQ."
        );
    }
};

return (
    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">
                    FAQ Management
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                    Add, edit and manage frequently asked questions.
                </p>
            </div>

            <button
                onClick={() =>
                    navigate("/admin-dashboard", {
                        state: { activePage: "AddFAQ" }
                    })
                }
                className="flex items-center gap-2 rounded-xl bg-purple-700 px-5 py-3 font-semibold text-white hover:bg-purple-800"
            >
                <FaPlus />
                Add FAQ
            </button>
        </div>

        <h3 className="mb-4 mt-7 text-lg font-bold text-slate-800">
            All FAQs ({faqs.length})
        </h3>

        {loading ? (
            <p className="py-8 text-center text-slate-500">
                Loading FAQs...
            </p>
        ) : faqs.length === 0 ? (
            <div className="py-10 text-center">
                <FaQuestionCircle className="mx-auto text-4xl text-purple-400" />

                <p className="mt-3 text-slate-500">
                    No FAQs yet. Click Add FAQ to create your first question.
                </p>
            </div>
        ) : (
            <div className="space-y-4">
                {faqs.map((faq) => (
                    <article
                        key={faq._id}
                        className="rounded-xl border border-slate-200 p-5"
                    >
                        <h4 className="font-bold text-slate-800">
                            {faq.question}
                        </h4>

                        <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                            {faq.answer}
                        </p>

                        <div className="mt-4 flex gap-2 border-t border-slate-100 pt-4">
                            <button
                                onClick={() =>
                                    navigate("/admin-dashboard", {
                                        state: {
                                            activePage: "AddFAQ",
                                            editingFAQ: faq
                                        }
                                    })
                                }
                                className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-100"
                            >
                                <FaPencilAlt />
                                Edit
                            </button>

                            <button
                                onClick={() => handleDeleteFaq(faq._id)}
                                className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
                            >
                                <FaTrash />
                                Delete
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        )}
    </section>
);


}

export default AdminFAQ;
