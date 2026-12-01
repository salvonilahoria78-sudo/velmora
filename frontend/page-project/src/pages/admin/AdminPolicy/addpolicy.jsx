
import { useEffect, useState } from "react";
import axios from "axios";

function AddPolicy({
    policyType = "",
    editingPolicy = null,
    onCancel,
}) {
    const [formData, setFormData] = useState({
        title: "",
        type: policyType,
        content: "",
        isActive: true,
    });

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
const api = import.meta.env.VITE_API_URL;
    useEffect(() => {
        setFormData({
            title: editingPolicy?.title || "",
            type: editingPolicy?.type || policyType || "",
            content: editingPolicy?.content || "",
            isActive: editingPolicy?.isActive ?? true,
        });

        setError("");
        setSuccess("");
    }, [editingPolicy, policyType]);

    const handleChange = (e) => {
        const { name, value, checked, type } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value,
        }));

        setError("");
        setSuccess("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (
            !formData.title.trim() ||
            !formData.type ||
            !formData.content.trim()
        ) {
            setError("Please fill in all required fields.");
            return;
        }

        const payload = {
            title: formData.title.trim(),
            type: formData.type,
            content: formData.content.trim(),
            isActive: formData.isActive,
        };

        try {
            setSaving(true);

            if (editingPolicy?._id) {
                await axios.put(
                    `${api}/api/policies/${editingPolicy._id}`,
                    payload
                );

                setSuccess("Policy updated successfully!");
            } else {
                await axios.post(
                    `${api}/api/policies`,
                    payload
                );

                setSuccess("Policy added successfully!");

                setFormData({
                    title: "",
                    type: policyType || "",
                    content: "",
                    isActive: true,
                });
            }

            if (onCancel) {
                setTimeout(() => {
                    onCancel();
                }, 1000);
            }
        } catch (err) {
            console.error("Policy save error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to save policy. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="mx-auto w-full max-w-4xl rounded-2xl border border-purple-100 bg-white p-5 shadow-lg sm:p-8">

            {/* Heading */}
            <div className="mb-8 border-b border-purple-100 pb-5">
                <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-purple-600">
                    Velmora Admin
                </p>

                <h2 className="text-2xl font-bold text-[#272757] sm:text-3xl">
                    {editingPolicy ? "Edit Policy" : "Add New Policy"}
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                    Enter your policy details below.
                </p>
            </div>

            {/* Error Message */}
            {error && (
                <div
                    role="alert"
                    className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                    {error}
                </div>
            )}

            {/* Success Message */}
            {success && (
                <div
                    role="status"
                    className="mb-5 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700"
                >
                    {success}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Policy Title */}
                <div>
                    <label
                        htmlFor="policyTitle"
                        className="mb-2 block text-sm font-semibold text-[#272757]"
                    >
                        Policy Title
                    </label>

                    <input
                        id="policyTitle"
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter policy title"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                        required
                    />
                </div>

                {/* Policy Type */}
                <div>
                    <label
                        htmlFor="policyType"
                        className="mb-2 block text-sm font-semibold text-[#272757]"
                    >
                        Policy Type
                    </label>

                    <select
                        id="policyType"
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                        required
                    >
                        <option value="">Select Policy Type</option>
                        <option value="return">Return</option>
                        <option value="exchange">Exchange</option>
                        <option value="privacy">Privacy</option>
                        <option value="shipping">Shipping</option>
                    </select>
                </div>

                {/* Policy Content */}
                <div>
                    <label
                        htmlFor="policyContent"
                        className="mb-2 block text-sm font-semibold text-[#272757]"
                    >
                        Policy Content
                    </label>

                    <textarea
                        id="policyContent"
                        name="content"
                        value={formData.content}
                        onChange={handleChange}
                        placeholder="Write complete policy details..."
                        rows={8}
                        className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 leading-7 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                        required
                    />
                </div>

                {/* Active Policy */}
                <label className="flex cursor-pointer items-center gap-3 rounded-lg bg-purple-50 p-4">
                    <input
                        type="checkbox"
                        name="isActive"
                        checked={formData.isActive}
                        onChange={handleChange}
                        className="h-4 w-4 accent-purple-600"
                    />

                    <span className="text-sm font-medium text-[#272757]">
                        Active Policy
                    </span>
                </label>

                {/* Buttons */}
                <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-5">
                    <button
                        type="submit"
                        disabled={saving}
                        className="rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {saving
                            ? "Saving..."
                            : editingPolicy
                                ? "Update Policy"
                                : "Save Policy"}
                    </button>

                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={saving}
                        className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-60"
                    >
                        ← Back
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AddPolicy;

