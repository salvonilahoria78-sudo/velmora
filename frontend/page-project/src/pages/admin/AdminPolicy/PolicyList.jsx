import { useEffect, useState, useCallback } from "react";
import axios from "axios";


function PolicyList({ policyType }) {
 
const [policies, setPolicies] = useState([]);
const [loading, setLoading] = useState(true);
const [showForm, setShowForm] = useState(false);
const [editingId, setEditingId] = useState(null);
const [saving, setSaving] = useState(false);
const [deletingId, setDeletingId] = useState(null);
const [error, setError] = useState("");
const [success, setSuccess] = useState("");


const [formData, setFormData] = useState({
    title: "",
    content: "",
    isActive: true,
});

const titles = {
    return: "Return",
    exchange: "Exchange",
    privacy: "Privacy",
    shipping: "Shipping",
};

const title = titles[policyType] || "Other";
const API = import.meta.env.VITE_API_URL;

// Fetch policies from backend
const fetchPolicies = useCallback(async () => {
    try {
        setLoading(true);
        setError("");

        const { data } = await axios.get(`${API}/api/policies`);
        console.log("Fetched policies:", data);
        const list = Array.isArray(data?.Policies)
            ? data.Policies
            : Array.isArray(data?.policies)
                ? data.policies
                : [];

        const filteredPolicies = list.filter(
            (policy) =>
                policy.type?.toLowerCase() ===
                policyType?.toLowerCase()
        );

        setPolicies(filteredPolicies);
    } catch (err) {
        console.error("Fetch policies error:", err);

        setError(
            err.response?.data?.message ||
            "Failed to load policies. Please try again."
        );
    } finally {
        setLoading(false);
    }
}, [policyType]);

useEffect(() => {
    fetchPolicies();
}, [fetchPolicies]);

// Reset form
const resetForm = () => {
    setFormData({
        title: "",
        content: "",
        isActive: true,
    });

    setEditingId(null);
    setShowForm(false);
    setError("");
    setSuccess("");
};

// Add policy
const handleAdd = () => {
    setFormData({
        title: "",
        content: "",
        isActive: true,
    });

    setEditingId(null);
    setError("");
    setSuccess("");
    setShowForm(true);
};

// Edit policy
const handleEdit = (policy) => {
    setFormData({
        title: policy.title || "",
        content: policy.content || "",
        isActive: policy.isActive ?? true,
    });

    setEditingId(policy._id);
    setError("");
    setSuccess("");
    setShowForm(true);
};

// Handle input changes
const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData((previous) => ({
        ...previous,
        [name]: type === "checkbox" ? checked : value,
    }));

    setError("");
    setSuccess("");
};

// Add or update policy
const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.title.trim() || !formData.content.trim()) {
        setError("Please enter both the policy title and content.");
        return;
    }

    if (!policyType || !titles[policyType]) {
        setError("Invalid policy type. Please select a valid policy section.");
        return;
    }

    const payload = {
        title: formData.title.trim(),
        type: policyType,
        content: formData.content.trim(),
        isActive: formData.isActive,
    };

    try {
        setSaving(true);

        if (editingId) {
            await axios.put(`${API}/${editingId}`, payload);

            setSuccess("Policy updated successfully!");
        } else {
            await axios.post(API, payload);

            setSuccess("Policy added successfully!");
        }

        await fetchPolicies();

        setFormData({
            title: "",
            content: "",
            isActive: true,
        });

        setEditingId(null);
        setShowForm(false);
    } catch (err) {
        console.error("Save policy error:", err);

        if (err.response?.status === 400) {
            setError(
                err.response?.data?.message ||
                "Unable to save the policy. Please check the details."
            );
        } else if (err.response?.status === 409) {
            setError(
                "A policy of this type already exists. Please edit the existing policy instead."
            );
        } else {
            setError(
                err.response?.data?.message ||
                "Failed to save the policy. Please try again."
            );
        }
    } finally {
        setSaving(false);
    }
};

// Delete policy
const handleDelete = async (id) => {
    const confirmed = window.confirm(
        `Are you sure you want to delete the ${title} policy?`
    );

    if (!confirmed) return;

    try {
        setDeletingId(id);
        setError("");
        setSuccess("");

        await axios.delete(`${API}/${id}`);

        setPolicies((previous) =>
            previous.filter((policy) => policy._id !== id)
        );

        setSuccess("Policy deleted successfully!");
    } catch (err) {
        console.error("Delete policy error:", err);

        setError(
            err.response?.data?.message ||
            "Failed to delete the policy. Please try again."
        );
    } finally {
        setDeletingId(null);
    }
};

return (
    <div className="min-h-[400px] bg-slate-50 p-4 sm:p-6">

        {/* Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
                <h2 className="text-2xl font-bold text-[#272757]">
                    {showForm
                        ? `${editingId ? "Edit" : "Add"} ${title} Policy`
                        : `Manage ${title} Policies`}
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                    Manage your Velmora {title.toLowerCase()} policy.
                </p>
            </div>

            <div className="flex flex-wrap gap-3">
                {showForm ? (
                    <button
                        type="button"
                        onClick={resetForm}
                        disabled={saving}
                        className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-60"
                    >
                        ← Back to Policies
                    </button>
                ) : (
                    <button
                        type="button"
                        onClick={handleAdd}
                        className="cursor-pointer rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-700"
                    >
                        + Add New {title} Policy
                    </button>
                )}
            </div>
        </div>

        {/* Error message */}
        {error && (
            <div
                role="alert"
                className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
                {error}
            </div>
        )}

        {/* Success message */}
        {success && (
            <div
                role="status"
                className="mb-5 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700"
            >
                {success}
            </div>
        )}

        {/* Add/Edit Form */}
        {showForm && (
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-3xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
            >
                {/* Policy title */}
                <div className="mb-5">
                    <label
                        htmlFor="policyTitle"
                        className="mb-2 block font-semibold text-slate-700"
                    >
                        Policy Title
                    </label>

                    <input
                        id="policyTitle"
                        name="title"
                        type="text"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder={`Enter ${title} policy title`}
                        className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                        required
                    />
                </div>

                {/* Policy type */}
                <div className="mb-5">
                    <label
                        htmlFor="policyType"
                        className="mb-2 block font-semibold text-slate-700"
                    >
                        Policy Type
                    </label>

                    <input
                        id="policyType"
                        type="text"
                        value={title}
                        readOnly
                        className="w-full rounded-lg border border-slate-300 bg-slate-100 px-4 py-3 text-slate-600"
                    />
                </div>

                {/* Policy content */}
                <div className="mb-5">
                    <label
                        htmlFor="policyContent"
                        className="mb-2 block font-semibold text-slate-700"
                    >
                        Policy Content
                    </label>

                    <textarea
                        id="policyContent"
                        name="content"
                        value={formData.content}
                        onChange={handleChange}
                        placeholder="Enter complete policy details..."
                        rows={7}
                        className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 leading-7 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                        required
                    />
                </div>

                {/* Active policy */}
                <label className="mb-6 flex cursor-pointer items-center gap-3 rounded-lg bg-purple-50 p-4 text-slate-700">
                    <input
                        type="checkbox"
                        name="isActive"
                        checked={formData.isActive}
                        onChange={handleChange}
                        className="h-4 w-4 accent-purple-600"
                    />

                    <span className="font-medium">
                        Active Policy
                    </span>
                </label>

                {/* Buttons */}
                <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-5">
                    <button
                        type="submit"
                        disabled={saving}
                        className="rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {saving
                            ? "Saving..."
                            : editingId
                                ? "Update Policy"
                                : "Save Policy"}
                    </button>

                    <button
                        type="button"
                        onClick={resetForm}
                        disabled={saving}
                        className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        )}

        {/* Policy list */}
        {!showForm && (
            <div>
                {loading ? (
                    <p className="rounded-lg bg-white p-6 text-slate-600">
                        Loading policies...
                    </p>
                ) : policies.length === 0 ? (
                    <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
                        <h3 className="text-lg font-semibold text-slate-700">
                            No {title.toLowerCase()} policy found.
                        </h3>

                        <p className="mt-2 text-slate-500">
                            Click Add New {title} Policy to create one.
                        </p>
                    </div>
                ) : (
                    <>
                        <p className="mb-4 text-sm text-slate-500">
                            Total {title} Policies: {policies.length}
                        </p>

                        {policies.map((policy) => (
                            <div
                                key={policy._id}
                                className="mb-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                            >
                                <div className="flex flex-wrap items-start justify-between gap-4">
                                    <div className="min-w-0 flex-1">
                                        <h3 className="break-words text-xl font-bold text-[#272757]">
                                            {policy.title}
                                        </h3>

                                        <p className="mt-1 text-xs uppercase tracking-wide text-slate-400">
                                            {title} Policy
                                        </p>
                                    </div>

                                    {/* Edit and Delete buttons */}
                                    <div className="flex shrink-0 flex-wrap gap-2">
                                        <button
                                            type="button"
                                            onClick={() => handleEdit(policy)}
                                            className="cursor-pointer rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2 font-semibold text-indigo-700 transition hover:bg-indigo-100"
                                        >
                                            ✏️ Edit
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleDelete(policy._id)}
                                            disabled={deletingId === policy._id}
                                            className="cursor-pointer rounded-lg border border-red-200 bg-red-50 px-4 py-2 font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            {deletingId === policy._id
                                                ? "Deleting..."
                                                : "🗑️ Delete"}
                                        </button>
                                    </div>
                                </div>

                                <p className="my-4 whitespace-pre-wrap break-words leading-7 text-slate-600">
                                    {policy.content}
                                </p>

                                <span
                                    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                                        policy.isActive
                                            ? "bg-green-100 text-green-700"
                                            : "bg-red-100 text-red-700"
                                    }`}
                                >
                                    Status: {policy.isActive ? "Active" : "Inactive"}
                                </span>
                            </div>
                        ))}
                    </>
                )}
            </div>
        )}
    </div>
);


}

export default PolicyList;
