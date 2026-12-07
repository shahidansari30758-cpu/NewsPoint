import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useParams, useNavigate } from "react-router-dom";
import {
  Clock,
  Eye,
  UserRound,
  CalendarDays,
  Share2,
  ArrowRight,
  ArrowLeft,
  TrendingUp,
  Bookmark,
} from "lucide-react";
import { motion } from "framer-motion";

import API from "../api/axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function NewsDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [news, setNews] = useState(null);
  const [latestNews, setLatestNews] = useState([]);
  const [popularNews, setPopularNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(false);
      setNews(null);

      try {
        const response = await API.get(`/news/${id}`);
        setNews(response.data.news);
      } catch (err) {
        console.log(err);
        setError(true);
      } finally {
        setLoading(false);
      }

      try {
        const response = await API.get("/news");
        setLatestNews(response.data.news || []);
      } catch (err) {
        console.log("Latest news error:", err);
      }

      try {
        const response = await API.get("/news/popular");
        setPopularNews(response.data.news || []);
      } catch (err) {
        console.log("Popular news error:", err);
      }
    };

    fetchData();
  }, [id]);

  const openNews = (newsId) => {
    navigate(`/news/${newsId}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formatDate = (date) => {
    if (!date) return "Latest Update";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: news.title,
          text: news.summary,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        console.log(err);
      }
    }
  };

  const otherNews = latestNews.filter((item) => item._id !== id);
  const relatedNews = otherNews
    .filter(
      (item) =>
        String(item.category?._id || item.category) ===
        String(news?.category?._id || news?.category),
    )
    .concat(
      otherNews.filter(
        (item) =>
          String(item.category?._id || item.category) !==
          String(news?.category?._id || news?.category),
      ),
    )
    .slice(0, 4);

  const trendingNews = popularNews
    .filter((item) => item._id !== id)
    .slice(0, 4);

  // Loading Skeleton
  if (loading) {
    return (
      <>
        <Navbar />

        <main className="max-w-7xl mx-auto px-4 py-10 animate-pulse">
          <div className="h-4 w-32 bg-slate-200 rounded mb-8" />

          <div className="max-w-4xl mx-auto">
            <div className="h-5 w-28 bg-slate-200 rounded" />
            <div className="h-12 bg-slate-200 rounded mt-5" />
            <div className="h-12 w-4/5 bg-slate-200 rounded mt-3" />
            <div className="h-5 w-full bg-slate-100 rounded mt-6" />

            <div className="flex gap-4 mt-8">
              <div className="h-10 w-36 bg-slate-200 rounded" />
              <div className="h-10 w-28 bg-slate-200 rounded" />
            </div>
          </div>

          <div className="h-64 sm:h-[480px] bg-slate-200 rounded-2xl mt-10" />

          <div className="grid lg:grid-cols-3 gap-8 mt-10">
            <div className="lg:col-span-2 space-y-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-4 bg-slate-200 rounded" />
              ))}
            </div>

            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 bg-slate-200 rounded" />
              ))}
            </div>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  // Error State
  if (error || !news) {
    return (
      <>
        <Navbar />

        <div className="min-h-[55vh] flex flex-col justify-center items-center text-center px-4">
          <h2 className="font-display text-3xl font-bold">Article Not Found</h2>

          <p className="text-slate-500 mt-3">
            This article is currently unavailable.
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-6 bg-editorial-red text-white px-6 py-3 rounded-lg font-bold"
          >
            Back to Home
          </button>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
    
      <Navbar />

      <main className="bg-white">
        {/* Article Header */}
        <section className="max-w-5xl mx-auto px-4 pt-10 sm:pt-16 pb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-editorial-red mb-9"
          >
            <ArrowLeft size={16} />
            Back
          </button>

          <motion.div
            key={id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-1 bg-editorial-red rounded" />

              <span className="text-editorial-red uppercase text-xs font-extrabold tracking-[2px]">
                {news.category?.name || "News"}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-navy-ink leading-[1.15] mt-6">
              {news.title}
            </h1>

            <p className="text-lg sm:text-xl text-slate-500 leading-relaxed mt-6 max-w-4xl">
              {news.summary}
            </p>

            {/* Author Information */}
            <div className="flex flex-wrap items-center justify-between gap-5 mt-9 pt-6 border-t border-b border-slate-200 py-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
                  <UserRound className="text-editorial-red" size={22} />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
                    Published By
                  </p>

                  <p className="font-bold text-navy-ink text-sm">
                    {news.author?.name || "NewsPoint Team"}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-xs text-slate-500">
                <span className="flex items-center gap-2">
                  <CalendarDays size={15} />
                  {formatDate(news.publishedAt)}
                </span>

                <span className="flex items-center gap-2">
                  <Eye size={15} />
                  {news.views || 0} Views
                </span>
              </div>

              <button
                onClick={handleShare}
                className="flex items-center gap-2 text-editorial-red font-bold text-sm hover:text-red-700"
              >
                <Share2 size={17} />
                {copied ? "Copied!" : "Share"}
              </button>
            </div>
          </motion.div>
        </section>

        {/* Large Image */}
        <section className="max-w-7xl mx-auto px-4">
          <div className="relative rounded-2xl overflow-hidden bg-slate-100">
            <img
              src={news.thumbnail}
              alt={news.title}
              className="w-full h-[280px] sm:h-[480px] lg:h-[560px] object-cover"
            />

            <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-black/40 to-transparent" />

            <span className="absolute bottom-5 left-5 text-white text-xs font-semibold">
              NewsPoint | {news.category?.name || "News"}
            </span>
          </div>
        </section>

        {/* Main Content */}
        <section className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Article Text */}
            <article className="lg:col-span-2 min-w-0">
              <div className="max-w-3xl mx-auto">
                <div className="border-l-4 border-editorial-red pl-5 py-1 mb-8">
                  <p className="font-display text-xl sm:text-2xl font-semibold text-navy-ink leading-relaxed">
                    {news.summary}
                  </p>
                </div>

                <div className="text-[16px] sm:text-[18px] leading-[2] text-slate-700 whitespace-pre-line break-words">
                  {news.content}
                </div>

                {/* Tags */}
                {news.tags?.length > 0 && (
                  <div className="border-t border-slate-200 mt-10 pt-7">
                    <h3 className="text-sm font-bold text-navy-ink mb-4">
                      Topics in this story
                    </h3>

                    <div className="flex flex-wrap gap-2">
                      {news.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-4 py-2 bg-slate-100 text-slate-600 rounded-full text-xs font-semibold hover:bg-red-50 hover:text-editorial-red transition"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Share Box */}
                <div className="mt-10 bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display font-bold text-xl text-navy-ink">
                      Share this article
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      Let others know about this story.
                    </p>
                  </div>

                  <button
                    onClick={handleShare}
                    className="bg-editorial-red text-white px-6 py-3 rounded-lg flex items-center gap-2 text-sm font-bold hover:bg-red-700 transition"
                  >
                    <Share2 size={17} />
                    Share Story
                  </button>
                </div>
              </div>
            </article>

            {/* Right Column */}
            <aside className="space-y-9">
              {/* Trending News */}
              <div>
                <div className="flex items-center justify-between border-b-2 border-navy-ink pb-3 mb-5">
                  <h2 className="font-display text-xl font-bold text-navy-ink">
                    Trending Now
                  </h2>

                  <TrendingUp className="text-editorial-red" size={20} />
                </div>

                <div className="space-y-5">
                  {trendingNews.map((item, index) => (
                    <div
                      key={item._id}
                      onClick={() => openNews(item._id)}
                      className="group flex gap-3 cursor-pointer"
                    >
                      <span className="font-display text-2xl font-bold text-slate-200">
                        0{index + 1}
                      </span>

                      <div className="min-w-0">
                        <p className="text-[10px] text-editorial-red uppercase font-bold">
                          {item.category?.name || "News"}
                        </p>

                        <h3 className="text-sm font-bold text-navy-ink line-clamp-2 mt-1 group-hover:text-editorial-red transition">
                          {item.title}
                        </h3>

                        <p className="text-[10px] text-slate-400 mt-2">
                          {formatDate(item.publishedAt)}
                        </p>
                      </div>
                    </div>
                  ))}

                  {trendingNews.length === 0 && (
                    <p className="text-sm text-slate-400">
                      No trending stories available.
                    </p>
                  )}
                </div>
              </div>

              {/* Latest Updates */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <h2 className="font-display font-bold text-xl text-navy-ink border-b border-slate-200 pb-4 mb-4">
                  Latest Updates
                </h2>

                <div className="space-y-5">
                  {otherNews.slice(0, 5).map((item) => (
                    <button
                      key={item._id}
                      onClick={() => openNews(item._id)}
                      className="text-left w-full group"
                    >
                      <h3 className="text-sm font-semibold text-slate-700 group-hover:text-editorial-red transition line-clamp-2">
                        {item.title}
                      </h3>

                      <p className="text-[10px] text-slate-400 mt-2">
                        {formatDate(item.publishedAt)}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Related News */}
        <section className="bg-slate-tint py-14">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-xs text-editorial-red font-bold uppercase tracking-widest mb-2">
                  Continue Reading
                </p>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-ink">
                  More Stories For You
                </h2>
              </div>

              <button
                onClick={() => navigate("/")}
                className="hidden sm:flex items-center gap-2 text-sm font-bold text-editorial-red"
              >
                View All
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedNews.map((item, index) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.07 }}
                  onClick={() => openNews(item._id)}
                  className="bg-white rounded-xl overflow-hidden border border-slate-200 cursor-pointer group hover:shadow-lg transition"
                >
                  <div className="h-48 overflow-hidden bg-slate-100">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>

                  <div className="p-4">
                    <p className="text-[10px] font-bold text-editorial-red uppercase">
                      {item.category?.name || "News"}
                    </p>

                    <h3 className="font-display font-bold text-navy-ink mt-2 line-clamp-2 group-hover:text-editorial-red transition">
                      {item.title}
                    </h3>

                    <p className="text-xs text-slate-500 mt-3 line-clamp-2">
                      {item.summary}
                    </p>

                    <div className="flex justify-between items-center mt-5 pt-3 border-t border-slate-100">
                      <span className="text-[10px] text-slate-400">
                        {formatDate(item.publishedAt)}
                      </span>

                      <ArrowRight size={16} className="text-editorial-red" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {relatedNews.length === 0 && (
              <p className="text-slate-500 text-sm">
                No more stories available.
              </p>
            )}
          </div>
        </section>

        {/* Popular News Horizontal */}
        <section className="max-w-7xl mx-auto px-4 py-14">
          <div className="flex items-center gap-3 mb-7">
            <TrendingUp className="text-editorial-red" size={24} />
            <h2 className="font-display text-2xl font-bold text-navy-ink">
              Popular on NewsPoint
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {trendingNews.slice(0, 2).map((item) => (
              <button
                key={item._id}
                onClick={() => openNews(item._id)}
                className="flex items-center gap-4 text-left bg-white border border-slate-200 rounded-xl p-3 hover:shadow-md transition group"
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-28 h-24 object-cover rounded-lg shrink-0"
                />

                <div>
                  <p className="text-[10px] uppercase font-bold text-editorial-red">
                    {item.category?.name || "News"}
                  </p>

                  <h3 className="font-display font-bold text-navy-ink mt-2 line-clamp-2 group-hover:text-editorial-red transition">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-400 mt-2">
                    {formatDate(item.publishedAt)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default NewsDetails;
