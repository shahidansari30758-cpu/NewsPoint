
import { useEffect, useMemo, useState } from "react";
import {
    ArrowLeft,
    Plus,
    Pencil,
    Trash2,
    X,
    Save,
    FolderOpen,
    Search,
    Layers3,
    FileText,
    Newspaper,
    Loader2,
    Tag,
    RefreshCw
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

function AdminCategories() {
    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [search, setSearch] = useState("");

    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [showForm, setShowForm] = useState(false);

    const fetchCategories = async () => {
        try {
            const response = await API.get("/categories");
            setCategories(response.data.categories || []);
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to load categories"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const filteredCategories = useMemo(() => {
        return categories.filter((item) =>
            `${item.name} ${item.slug} ${item.description || ""}`
                .toLowerCase()
                .includes(search.toLowerCase())
        );
    }, [categories, search]);

    const resetForm = () => {
        setName("");
        setDescription("");
        setEditId(null);
        setShowForm(false);
    };

    const handleAdd = () => {
        resetForm();
        setShowForm(true);
    };

    const handleEdit = (category) => {
        setName(category.name || "");
        setDescription(category.description || "");
        setEditId(category._id);
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name.trim()) {
            toast.error("Category name is required");
            return;
        }

        const categoryData = {
            name: name.trim(),
            description: description.trim()
        };

        try {
            setSaving(true);

            if (editId) {
                const response = await API.put(
                    `/categories/${editId}`,
                    categoryData
                );

                toast.success(
                    response.data.message || "Category updated successfully"
                );
            } else {
                const response = await API.post(
                    "/categories",
                    categoryData
                );

                toast.success(
                    response.data.message || "Category created successfully"
                );
            }

            resetForm();
            await fetchCategories();

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Something went wrong"
            );
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this category?"
        );

        if (!confirmDelete) return;

        try {
            const response = await API.delete(`/categories/${id}`);

            toast.success(
                response.data.message || "Category deleted successfully"
            );

            await fetchCategories();

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to delete category"
            );
        }
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-slate-800">

            {/* Header */}
            <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">

                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => navigate("/admin/dashboard")}
                            className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 transition"
                        >
                            <ArrowLeft size={20} />
                        </button>

                        <div>
                            <h1 className="text-lg sm:text-xl font-extrabold">
                                Category Management
                            </h1>
                            <p className="text-xs sm:text-sm text-slate-500">
                                Organize your NewsPoint content
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={handleAdd}
                        className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 sm:px-5 py-3 rounded-xl font-bold text-sm transition shadow-lg shadow-red-100"
                    >
                        <Plus size={19} />
                        <span className="hidden sm:inline">Add Category</span>
                        <span className="sm:hidden">Add</span>
                    </button>

                </div>
            </header>

            <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8">

                {/* Page Intro */}
                <div className="mb-8">
                    <p className="text-xs font-bold tracking-[0.2em] text-red-600 uppercase mb-2">
                        Content Organization
                    </p>

                    <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                        Manage Categories<span className="text-red-600">.</span>
                    </h2>

                    <p className="text-slate-500 mt-2 max-w-2xl">
                        Create, organize and manage the categories used to
                        structure your news articles.
                    </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">

                    <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
                        <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                            <Layers3 size={23} />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">
                                Total Categories
                            </p>
                            <h3 className="text-2xl font-black">
                                {categories.length}
                            </h3>
                        </div>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
                        <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                            <FolderOpen size={23} />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">
                                Available Sections
                            </p>
                            <h3 className="text-2xl font-black">
                                {categories.length}
                            </h3>
                        </div>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
                        <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                            <FileText size={23} />
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">
                                Content Structure
                            </p>
                            <h3 className="text-lg font-black">
                                Organized
                            </h3>
                        </div>
                    </div>

                </div>

                {/* Add / Edit Form */}
                <AnimatePresence>
                    {showForm && (
                        <motion.section
                            initial={{ opacity: 0, height: 0, y: -10 }}
                            animate={{ opacity: 1, height: "auto", y: 0 }}
                            exit={{ opacity: 0, height: 0, y: -10 }}
                            className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 shadow-sm mb-8 overflow-hidden"
                        >

                            <div className="flex justify-between items-center mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                                        {editId ? <Pencil size={20} /> : <Plus size={21} />}
                                    </div>

                                    <div>
                                        <h3 className="font-extrabold text-lg">
                                            {editId ? "Edit Category" : "Create New Category"}
                                        </h3>
                                        <p className="text-xs text-slate-500">
                                            Enter category information below
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
                                >
                                    <X size={21} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit}>
                                <div className="grid md:grid-cols-2 gap-5">

                                    <div>
                                        <label className="block text-sm font-bold mb-2">
                                            Category Name *
                                        </label>

                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Example: Technology"
                                            required
                                            className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-red-500 focus:ring-4 focus:ring-red-50 transition"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold mb-2">
                                            Category Description
                                        </label>

                                        <input
                                            type="text"
                                            value={description}
                                            onChange={(e) => setDescription(e.target.value)}
                                            placeholder="Write a short description..."
                                            className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-red-500 focus:ring-4 focus:ring-red-50 transition"
                                        />
                                    </div>

                                </div>

                                <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-5 border-t border-slate-100">

                                    <button
                                        type="button"
                                        onClick={resetForm}
                                        className="px-6 py-3 rounded-xl border border-slate-200 font-semibold hover:bg-slate-50 transition"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white font-bold transition"
                                    >
                                        {saving ? (
                                            <Loader2 size={18} className="animate-spin" />
                                        ) : (
                                            <Save size={18} />
                                        )}

                                        {saving
                                            ? "Saving..."
                                            : editId
                                                ? "Update Category"
                                                : "Create Category"}
                                    </button>

                                </div>
                            </form>
                        </motion.section>
                    )}
                </AnimatePresence>

                {/* Category Library */}
                <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

                    {/* Toolbar */}
                    <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                        <div>
                            <h3 className="text-lg font-extrabold">
                                Category Library
                            </h3>
                            <p className="text-sm text-slate-500 mt-1">
                                Browse and manage your categories
                            </p>
                        </div>

                        <div className="flex items-center gap-2">

                            <div className="relative flex-1 sm:w-72">
                                <Search
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search categories..."
                                    className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-red-500 text-sm"
                                />
                            </div>

                            <button
                                onClick={() => {
                                    setLoading(true);
                                    fetchCategories();
                                }}
                                title="Refresh"
                                className="p-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition"
                            >
                                <RefreshCw size={18} />
                            </button>

                        </div>
                    </div>

                    {/* Category Cards */}
                    <div className="p-5 sm:p-6">

                        {loading ? (
                            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                                {[1, 2, 3, 4, 5, 6].map((item) => (
                                    <div
                                        key={item}
                                        className="h-40 rounded-2xl bg-slate-100 animate-pulse"
                                    />
                                ))}
                            </div>
                        ) : filteredCategories.length === 0 ? (
                            <div className="py-16 text-center">
                                <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4 text-slate-400">
                                    <FolderOpen size={30} />
                                </div>

                                <h3 className="font-bold text-lg">
                                    {search ? "No matching categories" : "No categories found"}
                                </h3>

                                <p className="text-sm text-slate-500 mt-2">
                                    {search
                                        ? "Try searching with another name."
                                        : "Create your first category to get started."}
                                </p>

                                {!search && (
                                    <button
                                        onClick={handleAdd}
                                        className="mt-5 inline-flex items-center gap-2 bg-red-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-red-700 transition"
                                    >
                                        <Plus size={18} />
                                        Add First Category
                                    </button>
                                )}
                            </div>
                        ) : (
                            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">

                                {filteredCategories.map((item, index) => (
                                    <motion.article
                                        key={item._id}
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.04 }}
                                        className="group border border-slate-200 rounded-2xl p-5 hover:border-red-200 hover:shadow-lg hover:shadow-slate-100 transition duration-300"
                                    >

                                        <div className="flex justify-between items-start">

                                            <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition">
                                                <FolderOpen size={23} />
                                            </div>

                                            <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">
                                                Active
                                            </span>

                                        </div>

                                        <h3 className="font-extrabold text-lg mt-5 break-words">
                                            {item.name}
                                        </h3>

                                        <p className="text-xs text-slate-400 mt-1 break-all">
                                            /{item.slug}
                                        </p>

                                        <p className="text-sm text-slate-500 mt-3 leading-6 min-h-12 line-clamp-2">
                                            {item.description || "No description available for this category."}
                                        </p>

                                        <div className="flex items-center justify-between border-t border-slate-100 mt-5 pt-4">

                                            <div className="flex items-center gap-2 text-xs text-slate-400">
                                                <Tag size={14} />
                                                Category
                                            </div>

                                            <div className="flex items-center gap-2">

                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    title="Edit Category"
                                                    className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 transition"
                                                >
                                                    <Pencil size={17} />
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(item._id)}
                                                    title="Delete Category"
                                                    className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition"
                                                >
                                                    <Trash2 size={17} />
                                                </button>

                                            </div>
                                        </div>

                                    </motion.article>
                                ))}

                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    {!loading && (
                        <div className="px-5 sm:px-6 py-4 border-t border-slate-100 bg-slate-50/70 flex justify-between items-center text-sm text-slate-500">
                            <span>
                                Showing {filteredCategories.length} of {categories.length} categories
                            </span>

                            <span className="font-semibold text-slate-700">
                                NewsPoint CMS
                            </span>
                        </div>
                    )}

                </section>

            </main>
        </div>
    );
}

export default AdminCategories;
