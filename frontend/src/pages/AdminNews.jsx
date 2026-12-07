
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  ArrowLeft,
  Newspaper,
  CalendarDays,
  RefreshCw,
  FileText,
  ChevronDown,
} from "lucide-react";

import API from "../api/axios";
import toast from "react-hot-toast";

function AdminNews() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalNews, setTotalNews] = useState(0);

  const navigate = useNavigate();

  // Fetch News
  const fetchNews = async (page = 1, append = false) => {
    try {
      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }

      const params = {
        page,
        limit: 10,
      };

      // Search
      if (search.trim()) {
        params.search = search.trim();
      }

      // Status filter
      if (statusFilter !== "all") {
        params.status = statusFilter;
      }

      const response = await API.get("/news/admin", {
        params,
      });

      const data = response.data;
      const newNews = data.news || [];

      // Add next page articles or replace old list
      setNews((previousNews) => {
        if (!append) return newNews;

        // Avoid duplicate articles
        const existingIds = new Set(
          previousNews.map((item) => item._id)
        );

        const uniqueNews = newNews.filter(
          (item) => !existingIds.has(item._id)
        );

        return [...previousNews, ...uniqueNews];
      });

      setCurrentPage(data.currentPage);
      setTotalPages(data.totalPages);
      setTotalNews(data.totalNews);

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch news"
      );
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  // Initial load + Search + Status filter
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchNews(1, false);
    }, 400);

    return () => clearTimeout(timer);
  }, [search, statusFilter]);

  // Refresh
  const handleRefresh = () => {
    fetchNews(1, false);
  };

  // Load More
  const handleLoadMore = () => {
    if (currentPage < totalPages && !loadingMore) {
      fetchNews(currentPage + 1, true);
    }
  };

  // Delete News
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this news?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/news/${id}`);

      toast.success("News deleted successfully");

      // Refresh from first page
      fetchNews(1, false);

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Delete failed"
      );
    }
  };

  // Counts based on currently loaded articles
  const publishedCount = news.filter(
    (item) => item.status?.toLowerCase() === "published"
  ).length;

  const draftCount = news.filter(
    (item) => item.status?.toLowerCase() === "draft"
  ).length;

  // Status styles
  const getStatusStyle = (status) => {
    if (status?.toLowerCase() === "published") {
      return "bg-green-50 text-green-700 border-green-100";
    }

    if (status?.toLowerCase() === "archived") {
      return "bg-slate-100 text-slate-600 border-slate-200";
    }

    return "bg-amber-50 text-amber-700 border-amber-100";
  };

  // Date format
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Desktop skeleton
  const SkeletonRow = () => (
    <tr className="animate-pulse border-b border-slate-100">
      <td className="p-4">
        <div className="w-20 h-14 bg-slate-200 rounded-lg" />
      </td>

      <td className="p-4">
        <div className="h-4 bg-slate-200 rounded w-48 mb-2" />
        <div className="h-3 bg-slate-100 rounded w-32" />
      </td>

      <td className="p-4">
        <div className="h-5 bg-slate-200 rounded w-24" />
      </td>

      <td className="p-4">
        <div className="h-6 bg-slate-200 rounded-full w-20" />
      </td>

      <td className="p-4">
        <div className="h-4 bg-slate-200 rounded w-24" />
      </td>
    </tr>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      {/* Top Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/admin/dashboard")}
              className="w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:text-red-600 hover:border-red-200 transition"
            >
              <ArrowLeft size={19} />
            </button>

            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Manage News
              </h1>

              <p className="text-xs text-slate-400 mt-1">
                NewsPoint / Content Management
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/admin/news/create")}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-3 sm:px-5 py-3 rounded-xl text-sm font-bold transition shadow-lg shadow-red-600/10"
          >
            <Plus size={18} />

            <span className="hidden sm:block">
              Add New Article
            </span>

            <span className="sm:hidden">
              Add News
            </span>
          </button>

        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* Page Intro */}
        <div className="mb-8">

          <div className="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-widest mb-3">
            <Newspaper size={15} />
            Content Workspace
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            All Articles
          </h2>

          <p className="text-slate-500 text-sm mt-2">
            Create, organize and manage all your published and draft news.
          </p>

        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">

          {/* Total */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-slate-500 font-medium">
                  Total Articles
                </p>

                <h3 className="text-3xl font-extrabold text-slate-900 mt-2">
                  {totalNews}
                </h3>
              </div>

              <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
                <Newspaper size={23} />
              </div>

            </div>
          </div>

          {/* Published */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-slate-500 font-medium">
                  Published (Loaded)
                </p>

                <h3 className="text-3xl font-extrabold text-green-600 mt-2">
                  {publishedCount}
                </h3>
              </div>

              <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                <FileText size={23} />
              </div>

            </div>
          </div>

          {/* Drafts */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-slate-500 font-medium">
                  Drafts (Loaded)
                </p>

                <h3 className="text-3xl font-extrabold text-amber-600 mt-2">
                  {draftCount}
                </h3>
              </div>

              <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                <Pencil size={22} />
              </div>

            </div>
          </div>

        </div>

        {/* News Management Panel */}
        <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

          {/* Panel Header */}
          <div className="p-5 sm:p-6 border-b border-slate-100">

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">

              <div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  Article Library
                </h3>

                <p className="text-xs text-slate-400 mt-1">
                  Manage all your news articles from here.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">

                {/* Search */}
                <div className="relative">

                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search articles..."
                    className="w-full sm:w-64 pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition"
                  />

                </div>

                {/* Refresh */}
                <button
                  onClick={handleRefresh}
                  disabled={loading || loadingMore}
                  className="flex items-center justify-center gap-2 px-4 py-3 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition disabled:opacity-50"
                >
                  <RefreshCw
                    size={16}
                    className={loading ? "animate-spin" : ""}
                  />

                  Refresh
                </button>

              </div>
            </div>

            {/* Status Filters */}
            <div className="flex items-center gap-2 mt-6 overflow-x-auto pb-1">

              {[
                { label: "All Articles", value: "all" },
                { label: "Published", value: "published" },
                { label: "Drafts", value: "draft" },
              ].map((filter) => (

                <button
                  key={filter.value}
                  onClick={() => setStatusFilter(filter.value)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition ${
                    statusFilter === filter.value
                      ? "bg-red-600 text-white"
                      : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                  }`}
                >
                  {filter.label}
                </button>

              ))}

            </div>

          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-bold">
                    Article
                  </th>

                  <th className="px-6 py-4 font-bold">
                    Category
                  </th>

                  <th className="px-6 py-4 font-bold">
                    Status
                  </th>

                  <th className="px-6 py-4 font-bold">
                    Published Date
                  </th>

                  <th className="px-6 py-4 font-bold text-right">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>

                {loading ? (

                  Array.from({ length: 5 }).map((_, index) => (
                    <SkeletonRow key={index} />
                  ))

                ) : news.length === 0 ? (

                  <tr>
                    <td colSpan="5" className="py-16 text-center">

                      <Search
                        size={32}
                        className="text-slate-300 mx-auto mb-3"
                      />

                      <h3 className="font-bold text-slate-700">
                        No articles found
                      </h3>

                      <p className="text-sm text-slate-400 mt-1">
                        Try another search or change the status filter.
                      </p>

                    </td>
                  </tr>

                ) : (

                  news.map((item) => (

                    <tr
                      key={item._id}
                      className="border-b border-slate-100 hover:bg-slate-50/70 transition"
                    >

                      {/* Article */}
                      <td className="px-6 py-4">

                        <div className="flex items-center gap-4 min-w-[260px]">

                          <img
                            src={item.thumbnail}
                            alt={item.title}
                            className="w-20 h-14 object-cover rounded-lg bg-slate-100"
                          />

                          <div>
                            <p className="font-bold text-sm text-slate-800 line-clamp-2 max-w-xs">
                              {item.title}
                            </p>

                            <p className="text-xs text-slate-400 mt-1">
                              ID: {item._id.slice(-8)}
                            </p>
                          </div>

                        </div>

                      </td>

                      {/* Category */}
                      <td className="px-6 py-4">
                        <span className="text-sm text-slate-600">
                          {item.category?.name || "N/A"}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex px-3 py-1.5 rounded-full border text-xs font-bold capitalize ${getStatusStyle(item.status)}`}
                        >
                          {item.status || "Draft"}
                        </span>
                      </td>

                      {/* Date */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <CalendarDays size={15} />
                          {formatDate(item.publishedAt)}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4">

                        <div className="flex items-center justify-end gap-2">

                          <button
                            onClick={() =>
                              navigate(`/admin/news/edit/${item._id}`)
                            }
                            title="Edit article"
                            className="w-9 h-9 flex items-center justify-center rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            onClick={() => handleDelete(item._id)}
                            title="Delete article"
                            className="w-9 h-9 flex items-center justify-center rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition"
                          >
                            <Trash2 size={16} />
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

          {/* Mobile Article Cards */}
          <div className="md:hidden p-4 space-y-4">

            {loading ? (

              Array.from({ length: 4 }).map((_, index) => (

                <div
                  key={index}
                  className="animate-pulse border border-slate-100 rounded-xl p-4"
                >
                  <div className="flex gap-3">

                    <div className="w-20 h-16 bg-slate-200 rounded-lg shrink-0" />

                    <div className="flex-1">
                      <div className="h-4 bg-slate-200 rounded w-full mb-3" />
                      <div className="h-3 bg-slate-100 rounded w-2/3" />
                    </div>

                  </div>
                </div>

              ))

            ) : news.length === 0 ? (

              <div className="py-12 text-center">

                <Search
                  size={32}
                  className="text-slate-300 mx-auto mb-3"
                />

                <h3 className="font-bold text-slate-700">
                  No articles found
                </h3>

                <p className="text-sm text-slate-400 mt-1">
                  Try another search or filter.
                </p>

              </div>

            ) : (

              news.map((item) => (

                <div
                  key={item._id}
                  className="border border-slate-200 rounded-xl p-4"
                >

                  <div className="flex gap-3">

                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-20 h-16 object-cover rounded-lg bg-slate-100 shrink-0"
                    />

                    <div className="min-w-0 flex-1">

                      <h3 className="font-bold text-sm text-slate-800 line-clamp-2">
                        {item.title}
                      </h3>

                      <p className="text-xs text-slate-400 mt-1">
                        {item.category?.name || "N/A"}
                      </p>

                      <span
                        className={`inline-flex mt-2 px-2.5 py-1 rounded-full border text-[10px] font-bold capitalize ${getStatusStyle(item.status)}`}
                      >
                        {item.status || "Draft"}
                      </span>

                    </div>

                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 mt-4 pt-3">

                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <CalendarDays size={13} />
                      {formatDate(item.publishedAt)}
                    </span>

                    <div className="flex gap-2">

                      <button
                        onClick={() =>
                          navigate(`/admin/news/edit/${item._id}`)
                        }
                        className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-50 text-blue-600 text-xs font-bold"
                      >
                        <Pencil size={14} />
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(item._id)}
                        className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-red-50 text-red-600 text-xs font-bold"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>

                    </div>

                  </div>

                </div>

              ))

            )}

          </div>

          {/* Load More Button */}
          {!loading && currentPage < totalPages && (

            <div className="flex flex-col items-center gap-2 py-7 border-t border-slate-100">

              <button
                onClick={handleLoadMore}
                disabled={loadingMore}
                className="flex items-center gap-2 px-7 py-3 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-red-600 transition disabled:opacity-60 disabled:cursor-not-allowed"
              >

                {loadingMore ? (
                  <>
                    <RefreshCw size={17} className="animate-spin" />
                    Loading Articles...
                  </>
                ) : (
                  <>
                    Load More Articles
                    <ChevronDown size={18} />
                  </>
                )}

              </button>

              <p className="text-xs text-slate-400">
                Page {currentPage} of {totalPages}
              </p>

            </div>

          )}

          {/* Bottom Info */}
          {!loading && (

            <div className="px-5 py-4 border-t border-slate-100 bg-slate-50/70 flex flex-col sm:flex-row justify-between gap-2 text-xs text-slate-500">

              <p>
                Showing {news.length} of {totalNews} articles
              </p>

              <p>
                NewsPoint Content Management
              </p>

            </div>

          )}

        </section>

      </main>
    </div>
  );
}

export default AdminNews;
