import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function FAQ() {
    const api = import.meta.env.VITE_API_URL;
const [faqs, setFaqs] = useState([]);
const [openFAQ, setOpenFAQ] = useState(null);
const navigate = useNavigate();
useEffect(() => {
    const fetchFAQs = async () => {
        try {
            const response = await axios.get(
                `${api}/api/faqs`
            );

            setFaqs(response.data.faqs || []);
        } catch (error) {
            console.log("Error fetching FAQs:", error);
        }
    };

    fetchFAQs();
}, []);

const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
};

return (
    <div className="min-h-screen bg-[#FFF7FA] px-4 py-12 text-[#45263F]">

        <div className="mx-auto max-w-4xl">

            {/* Heading */}
            <div className="mb-10 text-center">

                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#A65B88]">
                    Velmora Support
                </p>

                <h1 className="mb-4 text-3xl font-bold tracking-tight text-[#512B49] md:text-4xl">
                    Frequently Asked Questions
                </h1>

                <p className="text-sm text-[#8A6A80]">
                    Find answers to your questions about shopping with Velmora.
                </p>

            </div>

            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                className="mb-6 rounded-full bg-[#783B68] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#512B49]"
            >
                ← Back
            </button>

            {/* FAQ List */}
            <div className="space-y-4">

                {faqs.length > 0 ? (
                    faqs.map((faq) => (
                        <div
                            key={faq._id}
                            className="overflow-hidden rounded-2xl border border-[#F0D6E5] bg-white shadow-[0_5px_22px_rgba(120,59,104,0.05)] transition hover:shadow-[0_8px_25px_rgba(120,59,104,0.10)]"
                        >

                            {/* Question */}
                            <button
                                type="button"
                                onClick={() => toggleFAQ(faq._id)}
                                className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-[#FFF7FA]"
                            >

                                <span className="text-base font-semibold text-[#512B49] md:text-lg">
                                    {faq.question}
                                </span>

                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F8E7F0] text-2xl font-medium text-[#783B68]">
                                    {openFAQ === faq._id ? "−" : "+"}
                                </span>

                            </button>

                            {/* Answer */}
                            {openFAQ === faq._id && (
                                <div className="border-t border-[#F3E2EB] bg-[#FFFAFC] px-5 py-4">

                                    <p className="text-sm leading-7 text-[#8A6A80]">
                                        {faq.answer}
                                    </p>

                                </div>
                            )}

                        </div>
                    ))
                ) : (
                    <div className="rounded-2xl border border-[#F0D6E5] bg-white py-16 text-center">

                        <p className="font-semibold text-[#512B49]">
                            No FAQs available right now.
                        </p>

                    </div>
                )}

            </div>

        </div>

    </div>
);

}

export default FAQ;
