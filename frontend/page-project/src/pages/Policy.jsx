import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function Policy() {
    const { type } = useParams();
    const navigate = useNavigate();
    const api = import.meta.env.VITE_API_URL;

    const [policies, setPolicies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const pageHeading = {
        return: "Return Policy",
        exchange: "Exchange Policy",
        privacy: "Privacy Policy",
        shipping: "Shipping Policy",
    };

    useEffect(() => {
        const fetchPolicies = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await axios.get(
                    `${api}/api/policies`
                );

                const allPolicies = response.data.Policies || [];

                const filteredPolicies = allPolicies.filter(
                    (item) =>
                        item.type?.toLowerCase() === type?.toLowerCase() &&
                        item.isActive !== false
                );

                setPolicies(filteredPolicies);
            } catch (err) {
                console.error("Policy fetch error:", err);
                setError("Unable to load policies. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchPolicies();
    }, [type]);

    return (
        <div className="min-h-screen bg-[#FFF7FA] px-4 py-12 sm:px-6">

            <div className="mx-auto max-w-4xl">

                {/* Page Heading */}
                <div className="mb-10 text-center">

                    <span className="inline-block rounded-full bg-[#FCE7F3] px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#A04478]">
                        Welcome to Velmora
                    </span>

                    <h1 className="mt-5 text-3xl font-extrabold text-[#512B49] sm:text-5xl">
                        {pageHeading[type] || "Our Policies"}
                    </h1>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#8A6A80] sm:text-base">
                        Your shopping experience matters to us. Explore
                        our policies and find all the important information
                        you need while shopping with Velmora.
                    </p>

                    <div className="mx-auto mt-6 h-1.5 w-24 rounded-full bg-gradient-to-r from-pink-400 to-purple-500" />

                </div>

                {/* Back Button */}
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="mb-8 inline-flex items-center gap-2 rounded-xl border border-[#F0D6E5] bg-white px-5 py-3 font-semibold text-[#783B68] shadow-sm transition duration-300 hover:border-[#D98BB7] hover:bg-[#FCE7F3] hover:shadow-md"
                >
                    <span>←</span>
                    Back
                </button>

                {/* Loading */}
                {loading && (
                    <div className="rounded-3xl border border-[#F0D6E5] bg-white p-12 text-center shadow-sm">

                        <div className="mx-auto mb-5 h-10 w-10 animate-spin rounded-full border-4 border-[#FCE7F3] border-t-[#A04478]" />

                        <p className="font-medium text-[#8A6A80]">
                            Loading policies...
                        </p>

                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div
                        role="alert"
                        className="rounded-2xl border border-red-200 bg-red-50 p-7 text-center"
                    >
                        <p className="font-semibold text-red-600">
                            {error}
                        </p>
                    </div>
                )}

                {/* No Policies */}
                {!loading && !error && policies.length === 0 && (
                    <div className="rounded-3xl border border-[#F0D6E5] bg-white px-6 py-14 text-center shadow-sm">

                        <div className="mb-5 text-5xl">📄</div>

                        <h2 className="text-2xl font-bold text-[#512B49]">
                            Policy Not Available
                        </h2>

                        <p className="mt-3 leading-7 text-[#8A6A80]">
                            This policy has not been published yet.
                            Please check back later.
                        </p>

                    </div>
                )}

                {/* All Matching Policies */}
                {!loading && !error && policies.length > 0 && (
                    <div className="space-y-7">

                        {policies.map((policy, index) => (
                            <article
                                key={policy._id}
                                className="overflow-hidden rounded-3xl border border-[#F0D6E5] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                            >

                                {/* Card Header */}
                                <div className="border-b border-[#F5DDEB] bg-gradient-to-r from-[#FCE7F3] to-[#F3E8FF] px-6 py-6 sm:px-8">

                                    <div className="flex flex-wrap items-center justify-between gap-4">

                                        <h2 className="text-xl font-bold text-[#512B49] sm:text-2xl">
                                            {policy.title}
                                        </h2>

                                        <span className="rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#A04478] shadow-sm">
                                            {pageHeading[type] || "Policy"}
                                        </span>

                                    </div>

                                    <p className="mt-3 text-sm font-medium text-[#A17A95]">
                                        Policy {index + 1}
                                    </p>

                                </div>

                                {/* Card Content */}
                                <div className="px-6 py-7 sm:px-8 sm:py-9">

                                    <div className="whitespace-pre-wrap break-words text-[15px] leading-8 text-[#66505F]">
                                        {policy.content}
                                    </div>

                                </div>

                            </article>
                        ))}

                    </div>
                )}

                {/* Footer Note */}
                {!loading && !error && policies.length > 0 && (
                    <div className="mt-12 border-t border-[#F0D6E5] pt-7 text-center">

                        <p className="text-lg font-bold text-[#512B49]">
                            Thank You for Choosing Velmora 💗
                        </p>

                        <p className="mt-2 text-sm text-[#A17A95]">
                            We appreciate your trust and support.
                        </p>

                    </div>
                )}

            </div>
        </div>
    );
}

export default Policy;