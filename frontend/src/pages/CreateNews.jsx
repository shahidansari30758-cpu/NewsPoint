
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ImagePlus,
  Send,
  Newspaper,
  Eye,
  Star,
  Tag,
  FileText,
  CheckCircle2,
  Globe,
  Save
} from "lucide-react";

import API from "../api/axios";
import toast from "react-hot-toast";

function CreateNews() {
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
  const [loading, setLoading] = useState(false);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await API.get("/categories");
        setCategories(response.data.categories || []);
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Failed to load categories"
        );
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleSubmit = async (e, selectedStatus = status) => {
    e.preventDefault();

    if (!category) {
      toast.error("Please select a category");
      return;
    }

    const newsData = {
      title,
      summary,
      content,
      thumbnail,
      category,
      tags: tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      status: selectedStatus,
      isFeatured
    };

    try {
      setLoading(true);

      const response = await API.post("/news", newsData);

      toast.success(
        response.data.message || "News created successfully"
      );

      navigate("/admin/news");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to create news"
      );
    } finally {
      setLoading(false);
    }
  };

  const selectedCategory = categories.find(
    (item) => item._id === category
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/admin/news")}
              className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:text-red-600 hover:border-red-200 transition"
            >
              <ArrowLeft size={19} />
            </button>

            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Create Article
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                NewsPoint / Content Studio
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-green-600 bg-green-50 border border-green-100 px-3 py-2 rounded-full">
            <CheckCircle2 size={15} />
            Ready to create
          </div>

        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* Intro */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-widest mb-3">
            <Newspaper size={15} />
            Editorial Workspace
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Create Something Newsworthy.
          </h2>

          <p className="text-slate-500 text-sm mt-2">
            Write your story, add details and prepare it for publication.
          </p>
        </div>

        <form onSubmit={(e) => handleSubmit(e)}>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">

            {/* Main Form */}
            <div className="lg:col-span-8 space-y-6">

              {/* Article Details */}
              <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 shadow-sm">

                <div className="flex items-center gap-3 border-b border-slate-100 pb-5 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                    <FileText size={21} />
                  </div>

                  <div>
                    <h3 className="font-extrabold text-slate-900">
                      Article Details
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Add your headline and story content.
                    </p>
                  </div>
                </div>

                {/* Title */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-bold text-slate-700">
                      News Title <span className="text-red-500">*</span>
                    </label>

                    <span className="text-xs text-slate-400">
                      {title.length} characters
                    </span>
                  </div>

                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Write an attention-grabbing headline..."
                    required
                    className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-4 text-base font-semibold text-slate-800 outline-none focus:bg-white focus:border-red-400 focus:ring-4 focus:ring-red-50 transition"
                  />
                </div>

                {/* Summary */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-bold text-slate-700">
                      Short Summary <span className="text-red-500">*</span>
                    </label>

                    <span className="text-xs text-slate-400">
                      {summary.length} characters
                    </span>
                  </div>

                  <textarea
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Write a short introduction to your story..."
                    rows={3}
                    required
                    className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 text-sm text-slate-700 outline-none focus:bg-white focus:border-red-400 focus:ring-4 focus:ring-red-50 transition resize-y"
                  />
                </div>

                {/* Full Content */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Full News Content <span className="text-red-500">*</span>
                  </label>

                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write your complete news story here..."
                    rows={14}
                    required
                    className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-4 text-sm leading-7 text-slate-700 outline-none focus:bg-white focus:border-red-400 focus:ring-4 focus:ring-red-50 transition resize-y"
                  />

                  <p className="text-xs text-slate-400 mt-2">
                    Write a clear and informative article for your readers.
                  </p>
                </div>

              </section>

              {/* Thumbnail */}
              <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 shadow-sm">

                <div className="flex items-center gap-3 border-b border-slate-100 pb-5 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <ImagePlus size={21} />
                  </div>

                  <div>
                    <h3 className="font-extrabold text-slate-900">
                      Featured Image
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Add a thumbnail for your news article.
                    </p>
                  </div>
                </div>

                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Thumbnail Image URL <span className="text-red-500">*</span>
                </label>

                <input
                  type="url"
                  value={thumbnail}
                  onChange={(e) => {
                    setThumbnail(e.target.value);
                    setImageError(false);
                  }}
                  placeholder="https://example.com/image.jpg"
                  required
                  className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 text-sm outline-none focus:bg-white focus:border-red-400 focus:ring-4 focus:ring-red-50 transition"
                />

                {thumbnail && !imageError ? (
                  <div className="mt-5">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Image Preview
                      </p>
                      <span className="text-xs text-green-600 font-semibold">
                        Preview
                      </span>
                    </div>

                    <img
                      src={thumbnail}
                      alt="Article thumbnail preview"
                      onError={() => setImageError(true)}
                      className="w-full max-h-72 object-cover rounded-xl border border-slate-200"
                    />
                  </div>
                ) : thumbnail ? (
                  <p className="text-sm text-red-500 mt-3">
                    Image could not be loaded. Please check the URL.
                  </p>
                ) : (
                  <div className="mt-5 border-2 border-dashed border-slate-200 rounded-xl py-12 text-center bg-slate-50">
                    <ImagePlus size={32} className="text-slate-300 mx-auto mb-3" />
                    <p className="text-sm font-semibold text-slate-500">
                      Image preview will appear here
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Paste an image URL above.
                    </p>
                  </div>
                )}

              </section>

              {/* Category and Tags */}
              <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 shadow-sm">

                <div className="flex items-center gap-3 border-b border-slate-100 pb-5 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                    <Tag size={21} />
                  </div>

                  <div>
                    <h3 className="font-extrabold text-slate-900">
                      Organization
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Categorize and tag your story.
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Category <span className="text-red-500">*</span>
                    </label>

                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      required
                      disabled={categoriesLoading}
                      className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 text-sm outline-none focus:bg-white focus:border-red-400 transition"
                    >
                      <option value="">
                        {categoriesLoading
                          ? "Loading categories..."
                          : "Select Category"}
                      </option>

                      {categories.map((item) => (
                        <option key={item._id} value={item._id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Tags
                    </label>

                    <input
                      type="text"
                      value={tags}
                      onChange={(e) => setTags(e.target.value)}
                      placeholder="AI, Technology, India"
                      className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 text-sm outline-none focus:bg-white focus:border-red-400 transition"
                    />
                  </div>

                </div>

                <p className="text-xs text-slate-400 mt-3">
                  Separate multiple tags using commas.
                </p>

              </section>

            </div>

            {/* Right Sidebar */}
            <aside className="lg:col-span-4 space-y-6">

              {/* Live Preview */}
              <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">

                <div className="flex items-center gap-2 border-b border-slate-100 pb-4 mb-5">
                  <Eye size={19} className="text-red-600" />
                  <h3 className="font-extrabold text-slate-900">
                    Live Preview
                  </h3>
                </div>

                <div className="border border-slate-200 rounded-xl overflow-hidden">
                  {thumbnail && !imageError ? (
                    <img
                      src={thumbnail}
                      alt="Preview"
                      className="w-full aspect-video object-cover"
                    />
                  ) : (
                    <div className="w-full aspect-video bg-slate-100 flex items-center justify-center">
                      <ImagePlus size={36} className="text-slate-300" />
                    </div>
                  )}

                  <div className="p-4">
                    <span className="inline-block bg-red-50 text-red-600 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded mb-3">
                      {selectedCategory?.name || "Category"}
                    </span>

                    <h3 className="text-lg font-extrabold text-slate-900 leading-6">
                      {title || "Your news headline will appear here"}
                    </h3>

                    <p className="text-xs text-slate-500 mt-3 leading-5 line-clamp-3">
                      {summary || "Your article summary will appear here."}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-4 text-xs text-slate-400">
                  <Eye size={14} />
                  Preview updates as you type.
                </div>

              </section>

              {/* Publishing Settings */}
              <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">

                <h3 className="font-extrabold text-slate-900 border-b border-slate-100 pb-4 mb-5">
                  Publishing Settings
                </h3>

                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Article Status
                </label>

                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 text-sm outline-none focus:border-red-400 transition"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>

                <div className="mt-5 border-t border-slate-100 pt-5">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isFeatured}
                      onChange={(e) => setIsFeatured(e.target.checked)}
                      className="w-5 h-5 mt-0.5 accent-red-600"
                    />

                    <div>
                      <span className="flex items-center gap-2 text-sm font-bold text-slate-800">
                        <Star size={16} className="text-amber-500" />
                        Featured Article
                      </span>

                      <p className="text-xs text-slate-400 mt-1 leading-5">
                        Highlight this article in featured news sections.
                      </p>
                    </div>
                  </label>
                </div>

                <div className="mt-5 p-3 rounded-xl bg-slate-50 flex items-center gap-3">
                  <Globe size={19} className="text-slate-500" />

                  <div>
                    <p className="text-xs font-bold text-slate-700">
                      Publication Status
                    </p>
                    <p className="text-xs text-slate-400 mt-1 capitalize">
                      {status}
                    </p>
                  </div>
                </div>

              </section>

              {/* Actions */}
              <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <h3 className="font-extrabold text-slate-900 mb-4">
                  Publish Article
                </h3>

                <button
                  type="submit"
                  disabled={loading || categoriesLoading}
                  className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white px-5 py-3.5 rounded-xl text-sm font-bold transition shadow-lg shadow-red-600/10"
                >
                  <Send size={17} />
                  {loading ? "Creating Article..." : "Create Article"}
                </button>

                <button
                  type="button"
                  disabled={loading || categoriesLoading}
                  onClick={(e) => handleSubmit(e, "draft")}
                  className="w-full flex items-center justify-center gap-2 border border-slate-200 hover:bg-slate-50 text-slate-700 px-5 py-3.5 rounded-xl text-sm font-bold mt-3 transition"
                >
                  <Save size={17} />
                  Save as Draft
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/admin/news")}
                  className="w-full text-sm text-slate-400 hover:text-red-600 font-semibold mt-4 transition"
                >
                  Cancel and Go Back
                </button>
              </section>

            </aside>
          </div>
        </form>

        <div className="text-center text-xs text-slate-400 mt-10 pb-5">
          © {new Date().getFullYear()} NewsPoint Content Studio
        </div>

      </main>
    </div>
  );
}

export default CreateNews;
