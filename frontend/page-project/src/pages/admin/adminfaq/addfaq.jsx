
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import BackButton from "../../../components/common/backbutton";
const API = `${import.meta.env.VITE_API_URL}/api/faqs`;
const api = import.meta.env.VITE_API_URL;

function AddFAQ({ editingFAQ, onCancelEdit }) {
    const navigate = useNavigate();

    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);

    // Edit karte waqt purana question aur answer dikhana
    useEffect(() => {
        if (editingFAQ) {
            setQuestion(editingFAQ.question || "");
            setAnswer(editingFAQ.answer || "");
        } else {
            setQuestion("");
            setAnswer("");
        }
    }, [editingFAQ]);

    // FAQ save ya update karna
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!question.trim() || !answer.trim()) {
            toast.error("Please enter both question and answer.");
            return;
        }

        setLoading(true);

        try {
            if (editingFAQ?._id) {
                // Existing FAQ update
                await axios.put(
                    `${API}/faqs/${editingFAQ._id}`,
                    {
                        question: question.trim(),
                        answer: answer.trim()
                    }
                );

                toast.success("FAQ updated successfully!");
            } else {
                // New FAQ add
                await axios.post(`${API}/faqs`, {
                    question: question.trim(),
                    answer: answer.trim()
                });

                toast.success("FAQ added successfully!");
            }

            setQuestion("");
            setAnswer("");

            if (onCancelEdit) {
                onCancelEdit();
            } else {
                navigate("/admin-dashboard", {
                    state: { activePage: "FAQs" }
                });
            }
        } catch (error) {
            console.error("FAQ save failed:", error);

            toast.error(
                error.response?.data?.message ||
                "Failed to save FAQ."
            );
        } finally {
            setLoading(false);
        }
    };

    // Wapas All FAQs par jana
    const handleBack = () => {
        if (onCancelEdit) {
            onCancelEdit();
        } else {
            navigate("/admin-dashboard", {
                state: { activePage: "FAQs" }
            });
        }
    };

    return (
        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">

            <BackButton
                label="Back to All FAQs"
                onClick={handleBack}
            />

            <h2 className="text-2xl font-bold text-slate-800">
                {editingFAQ ? "Edit FAQ" : "Add New FAQ"}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
                Add a frequently asked question and its answer.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">

                <label className="block text-sm font-semibold text-slate-700">
                    Question <span className="text-red-500">*</span>

                    <input
                        type="text"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="Enter FAQ question"
                        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-purple-500"
                        required
                    />
                </label>

                <label className="block text-sm font-semibold text-slate-700">
                    Answer <span className="text-red-500">*</span>

                    <textarea
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        placeholder="Enter FAQ answer"
                        rows="5"
                        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-purple-500"
                        required
                    />
                </label>

                <div className="flex flex-wrap gap-3">

                    <button
                        type="submit"
                        disabled={loading}
                        className="rounded-xl bg-[#272757] px-5 py-3 text-sm font-semibold text-white hover:bg-purple-800 disabled:opacity-60"
                    >
                        {loading
                            ? "Saving..."
                            : editingFAQ
                                ? "Update FAQ"
                                : "Save FAQ"}
                    </button>

                    <button
                        type="button"
                        onClick={handleBack}
                        className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                    >
                        Cancel
                    </button>


                </div>
            </form>
        </section>
    );
}

export default AddFAQ;

