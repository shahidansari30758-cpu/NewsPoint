import { useEffect, useState } from "react";
import { TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

import API from "../api/axios";
import NewsCard from "./NewsCard";

function PopularNews() {
  const [popularNews, setPopularNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchPopularNews = async () => {
    try {
      setLoading(true);
      setError(false);

      const response = await API.get("/news/popular");
      setPopularNews(response.data.news || []);
    } catch (error) {
      console.log("Popular news error:", error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPopularNews();
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">

      {/* Heading */}
      <div className="flex items-end justify-between mb-7">
        <div>
          <p className="text-editorial-red text-xs font-bold uppercase tracking-[2px] mb-2">
            Most Read
          </p>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
              <TrendingUp className="text-editorial-red" size={23} />
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-ink">
              Popular News
            </h2>
          </div>
        </div>

        <span className="hidden sm:block text-sm text-slate-500">
          Trending stories right now
        </span>
      </div>

      {/* Loading Skeleton */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden animate-pulse"
            >
              <div className="h-52 bg-slate-200" />

              <div className="p-4">
                <div className="h-3 w-28 bg-slate-200 rounded" />
                <div className="h-5 w-full bg-slate-200 rounded mt-4" />
                <div className="h-5 w-3/4 bg-slate-200 rounded mt-2" />
                <div className="h-3 w-full bg-slate-100 rounded mt-4" />
                <div className="h-3 w-2/3 bg-slate-100 rounded mt-2" />

                <div className="border-t border-slate-100 mt-5 pt-4">
                  <div className="h-3 w-24 bg-slate-200 rounded" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
          <p className="text-slate-600 mb-4">
            Unable to load popular news.
          </p>

          <button
            onClick={fetchPopularNews}
            className="bg-editorial-red text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-red-700 transition"
          >
            Try Again
          </button>
        </div>
      ) : popularNews.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
          <p className="text-slate-500">
            No popular news available.
          </p>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {popularNews.map((news) => (
            <NewsCard
              key={news._id}
              id={news._id}
              image={news.thumbnail}
              category={news.category?.name}
              title={news.title}
              summary={news.summary}
              date={
                news.publishedAt
                  ? new Date(news.publishedAt).toLocaleDateString("en-IN")
                  : "Latest Update"
              }
            />
          ))}
        </motion.div>
      )}

    </section>
  );
}

export default PopularNews;