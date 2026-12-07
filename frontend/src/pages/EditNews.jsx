
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    Save,
    ImagePlus,
    Newspaper,
    Eye,
    Star,
    Tag,
    FileText,
    CheckCircle2,
    Globe,
    Loader2
} from "lucide-react";
import API from "../api/axios";
import toast from "react-hot-toast";

function EditNews() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [summary, setSummary] = useState("");
    const [content, setContent] = useState("");
    const [thumbnail, setThumbnail] = useState("");
    const [category, setCategory] = useState("");
    const [tags, setTags] = useState("");
    const [status, setStatus] = useState("draft");
    const [isFeatured, setIsFeatured] = useState(false);

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [newsResponse, categoryResponse] = await Promise.all([
                    API.get(`/news/admin/${id}`),
                    API.get("/categories")
                ]);

                const news = newsResponse.data.news;

                setTitle(news.title || "");
                setSummary(news.summary || "");
                setContent(news.content || "");
                setThumbnail(news.thumbnail || "");
                setCategory(
                    typeof news.category === "object"
                        ? news.category?._id || ""
                        : news.category || ""
                );
                setTags((news.tags || []).join(", "));
                setStatus(news.status || "draft");
                setIsFeatured(news.isFeatured || false);

                setCategories(categoryResponse.data.categories || []);

            } catch (error) {
                toast.error(
                    error.response?.data?.message || "Failed to load news"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!category) {
            toast.error("Please select a category");
            return;
        }

        const updatedData = {
            title,
            summary,
            content,
            thumbnail,
            category,
            tags: tags
                .split(",")
                .map((tag) => tag.trim())
                .filter(Boolean),
            status,
            isFeatured
        };

        try {
            setSaving(true);

            const response = await API.put(`/news/${id}`, updatedData);

            toast.success(
                response.data.message || "News updated successfully"
            );

            navigate("/admin/news");

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to update news"
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="animate-spin text-red-600 mx-auto mb-3" size={34} />
                    <p className="text-slate-500 font-medium">Loading article...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-slate-800">

            {/* Header */}
            <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">

                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => navigate("/admin/news")}
                            className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 transition"
                        >
                            <ArrowLeft size={20} />
                        </button>

                        <div>
                            <div className="flex items-center gap-2">
                                <Newspaper size={19} className="text-red-600" />
                                <h1 className="text-lg sm:text-xl font-extrabold">
                                    Edit Article
                                </h1>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-500">
                                Update your existing news story
                            </p>
                        </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-2 text-sm text-emerald-600 font-semibold">
                        <CheckCircle2 size={17} />
                        Editing Mode
                    </div>

                </div>
            </header>

            <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8">

                {/* Intro */}
                <div className="mb-8">
                    <p className="text-xs font-bold tracking-[0.2em] text-red-600 uppercase mb-2">
                        Content Management Studio
                    </p>

                    <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                        Refine Your Story<span className="text-red-600">.</span>
                    </h2>

                    <p className="text-slate-500 mt-2 max-w-2xl">
                        Make changes to your article, update its presentation
                        and manage its publishing settings.
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="grid lg:grid-cols-[1fr_360px] gap-7 items-start">

                        {/* LEFT: EDITOR */}
                        <div className="space-y-6">

                            {/* Article Details */}
                            <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 shadow-sm">

                                <div className="flex items-center gap-3 mb-7">
                                    <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                                        <FileText size={20} />
                                    </div>

                                    <div>
                                        <h3 className="font-extrabold text-lg">
                                            Article Details
                                        </h3>
                                        <p className="text-xs text-slate-500">
                                            Edit your article information
                                        </p>
                                    </div>
                                </div>

                                {/* Title */}
                                <div className="mb-6">
                                    <div className="flex justify-between items-center mb-2">
                                        <label className="text-sm font-bold">
                                            Article Headline *
                                        </label>
                                        <span className="text-xs text-slate-400">
                                            {title.length} characters
                                        </span>
                                    </div>

                                    <input
                                        type="text"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        required
                                        maxLength={180}
                                        placeholder="Write an engaging headline..."
                                        className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-lg font-semibold outline-none focus:border-red-500 focus:ring-4 focus:ring-red-50 transition"
                                    />
                                </div>

                                {/* Summary */}
                                <div className="mb-6">
                                    <div className="flex justify-between items-center mb-2">
                                        <label className="text-sm font-bold">
                                            Short Summary *
                                        </label>
                                        <span className="text-xs text-slate-400">
                                            {summary.length} characters
                                        </span>
                                    </div>

                                    <textarea
                                        value={summary}
                                        onChange={(e) => setSummary(e.target.value)}
                                        rows={3}
                                        required
                                        maxLength={300}
                                        placeholder="Write a short description of your story..."
                                        className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-red-500 focus:ring-4 focus:ring-red-50 resize-y transition"
                                    />
                                </div>

                                {/* Content */}
                                <div>
                                    <div className="flex justify-between items-center mb-2">
                                        <label className="text-sm font-bold">
                                            Full Article Content *
                                        </label>
                                        <span className="text-xs text-slate-400">
                                            {content.length} characters
                                        </span>
                                    </div>

                                    <textarea
                                        value={content}
                                        onChange={(e) => setContent(e.target.value)}
                                        rows={12}
                                        required
                                        placeholder="Write your complete news article here..."
                                        className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-red-500 focus:ring-4 focus:ring-red-50 resize-y leading-7 transition"
                                    />

                                    <p className="text-xs text-slate-400 mt-2">
                                        Keep your content clear, informative and well structured.
                                    </p>
                                </div>
                            </section>

                            {/* Thumbnail */}
                            <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 shadow-sm">

                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                                        <ImagePlus size={20} />
                                    </div>

                                    <div>
                                        <h3 className="font-extrabold text-lg">
                                            Featured Image
                                        </h3>
                                        <p className="text-xs text-slate-500">
                                            Update your article thumbnail
                                        </p>
                                    </div>
                                </div>

                                <label className="block text-sm font-bold mb-2">
                                    Image URL *
                                </label>

                                <input
                                    type="url"
                                    value={thumbnail}
                                    onChange={(e) => {
                                        setThumbnail(e.target.value);
                                        setImageError(false);
                                    }}
                                    required
                                    placeholder="https://example.com/image.jpg"
                                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-red-500 focus:ring-4 focus:ring-red-50 transition"
                                />

                                {thumbnail && !imageError ? (
                                    <div className="mt-4 rounded-xl overflow-hidden border border-slate-200">
                                        <img
                                            src={thumbnail}
                                            alt="Article thumbnail"
                                            className="w-full h-56 object-cover"
                                            onError={() => setImageError(true)}
                                        />
                                    </div>
                                ) : (
                                    <div className="mt-4 h-40 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400">
                                        <ImagePlus size={30} />
                                        <p className="text-sm mt-2">
                                            {imageError ? "Image could not be loaded" : "Image preview"}
                                        </p>
                                    </div>
                                )}
                            </section>

                            {/* Organization */}
                            <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 shadow-sm">

                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                                        <Tag size={20} />
                                    </div>

                                    <div>
                                        <h3 className="font-extrabold text-lg">
                                            Organization
                                        </h3>
                                        <p className="text-xs text-slate-500">
                                            Manage category and article tags
                                        </p>
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-5">

                                    <div>
                                        <label className="block text-sm font-bold mb-2">
                                            Category *
                                        </label>

                                        <select
                                            value={category}
                                            onChange={(e) => setCategory(e.target.value)}
                                            required
                                            className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-red-500 bg-white"
                                        >
                                            <option value="">Select Category</option>

                                            {categories.map((item) => (
                                                <option key={item._id} value={item._id}>
                                                    {item.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold mb-2">
                                            Tags
                                        </label>

                                        <input
                                            type="text"
                                            value={tags}
                                            onChange={(e) => setTags(e.target.value)}
                                            placeholder="AI, Technology, India"
                                            className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-red-500"
                                        />
                                    </div>

                                </div>

                                <p className="text-xs text-slate-400 mt-3">
                                    Separate multiple tags using commas.
                                </p>
                            </section>

                        </div>

                        {/* RIGHT: SIDEBAR */}
                        <aside className="space-y-6 lg:sticky lg:top-24">

                            {/* Live Preview */}
                            <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">

                                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                                    <Eye size={18} className="text-red-600" />
                                    <h3 className="font-extrabold">
                                        Live Preview
                                    </h3>
                                </div>

                                <div className="p-4">
                                    <div className="rounded-xl overflow-hidden bg-slate-100 aspect-video">
                                        {thumbnail && !imageError ? (
                                            <img
                                                src={thumbnail}
                                                alt="Preview"
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="h-full flex items-center justify-center text-slate-400">
                                                <ImagePlus size={32} />
                                            </div>
                                        )}
                                    </div>

                                    <div className="mt-4">
                                        <span className="inline-block text-[10px] uppercase tracking-widest font-extrabold text-red-600 bg-red-50 px-2.5 py-1 rounded">
                                            {categories.find((item) => item._id === category)?.name || "Category"}
                                        </span>

                                        <h3 className="font-extrabold text-xl leading-tight mt-3 break-words">
                                            {title || "Your article headline will appear here"}
                                        </h3>

                                        <p className="text-sm text-slate-500 mt-3 leading-6 break-words">
                                            {summary || "Your article summary will appear here..."}
                                        </p>
                                    </div>
                                </div>
                            </section>

                            {/* Publishing Settings */}
                            <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">

                                <div className="flex items-center gap-2 mb-5">
                                    <Globe size={19} className="text-red-600" />
                                    <h3 className="font-extrabold">
                                        Publishing Settings
                                    </h3>
                                </div>

                                <label className="block text-sm font-bold mb-2">
                                    Article Status
                                </label>

                                <select
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value)}
                                    className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-white outline-none focus:border-red-500"
                                >
                                    <option value="draft">Draft</option>
                                    <option value="published">Published</option>
                                    <option value="archived">Archived</option>
                                </select>

                                <div className="mt-5 p-4 rounded-xl bg-slate-50 border border-slate-100">
                                    <label className="flex items-start gap-3 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={isFeatured}
                                            onChange={(e) => setIsFeatured(e.target.checked)}
                                            className="w-5 h-5 mt-0.5 accent-red-600"
                                        />

                                        <div>
                                            <p className="font-bold text-sm flex items-center gap-2">
                                                <Star size={15} className="text-amber-500" />
                                                Featured Article
                                            </p>
                                            <p className="text-xs text-slate-500 mt-1">
                                                Highlight this story on the homepage.
                                            </p>
                                        </div>
                                    </label>
                                </div>

                                <div className="mt-6 space-y-3">
                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white font-bold py-3.5 rounded-xl transition shadow-lg shadow-red-100"
                                    >
                                        {saving ? (
                                            <Loader2 size={18} className="animate-spin" />
                                        ) : (
                                            <Save size={18} />
                                        )}
                                        {saving ? "Updating Article..." : "Save Changes"}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => navigate("/admin/news")}
                                        className="w-full border border-slate-200 hover:bg-slate-50 font-semibold py-3 rounded-xl transition"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </section>

                            {/* Editing Info */}
                            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                                <div className="flex gap-2 items-center text-blue-700 font-bold text-sm">
                                    <CheckCircle2 size={17} />
                                    Editing Existing Article
                                </div>
                                <p className="text-xs text-blue-600 mt-2 leading-5">
                                    Your changes will be saved to this article. Make sure to review the preview before updating.
                                </p>
                            </div>

                        </aside>
                    </div>
                </form>
            </main>
        </div>
    );
}

export default EditNews;
