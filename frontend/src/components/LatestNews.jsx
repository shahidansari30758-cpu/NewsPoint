
import { useCallback, useEffect, useState } from "react";
import { AlertCircle, ArrowRight, Newspaper, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import API from "../api/axios";
import NewsCard from "./NewsCard";

// Skeleton Card
function NewsSkeleton() {
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-slate-200 animate-pulse">
      <div className="aspect-[16/10] bg-slate-200" />

      <div className="p-4 space-y-3">
        <div className="h-3 w-1/3 bg-slate-200 rounded" />
        <div className="h-5 w-full bg-slate-200 rounded" />
        <div className="h-5 w-4/5 bg-slate-200 rounded" />
        <div className="h-3 w-full bg-slate-200 rounded" />
        <div className="h-3 w-2/3 bg-slate-200 rounded" />
        <div className="flex justify-between pt-3">
          <div className="h-3 w-1/4 bg-slate-200 rounded" />
          <div className="h-3 w-1/4 bg-slate-200 rounded" />
        </div>
      </div>
    </div>
  );
}

function LatestNews() {
  const [newsData, setNewsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchNews = useCallback(async () => {
    try {
      setLoading(true);
      setError(false);

      const response = await API.get("/news");
      setNewsData(response.data.news || []);
    } catch (error) {
      console.log("News fetch error:", error);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  const formatDate = (date) => {
    if (!date) return "Latest";

    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) return "Latest";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-10 md:py-14">

      {/* Section Heading */}
      <div className="flex items-end justify-between gap-4 mb-7">
        <div className="flex items-center gap-3">
          <div className="w-1 h-9 bg-editorial-red rounded-full" />

          <div>
            <p className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-editorial-red">
              Stay Informed
            </p>

            <h2 className="font-display text-2xl md:text-3xl font-bold text-navy-ink">
              Latest News
            </h2>
          </div>
        </div>

        <span className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-500">
          <Newspaper size={16} className="text-editorial-red" />
          Fresh Updates
        </span>
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {Array.from({ length: 8 }).map((_, index) => (
            <NewsSkeleton key={index} />
          ))}
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div className="bg-white border border-slate-200 rounded-xl py-12 px-5 text-center">
          <AlertCircle size={35} className="text-editorial-red mx-auto mb-3" />

          <h3 className="font-display text-lg font-bold text-navy-ink">
            Unable to load news
          </h3>

          <p className="text-sm text-slate-500 mt-2">
            Please check your connection and try again.
          </p>

          <button
            onClick={fetchNews}
            className="mt-5 inline-flex items-center gap-2 bg-editorial-red text-white px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-red-700 transition-colors"
          >
            <RefreshCw size={15} />
            Try Again
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && newsData.length === 0 && (
        <div className="bg-white border border-slate-200 rounded-xl py-14 text-center">
          <Newspaper size={36} className="text-slate-300 mx-auto mb-3" />

          <h3 className="font-display text-lg font-bold text-navy-ink">
            No News Available
          </h3>

          <p className="text-sm text-slate-500 mt-2">
            New stories will appear here when published.
          </p>
        </div>
      )}

      {/* News Cards */}
      {!loading && !error && newsData.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {newsData.map((news, index) => (
            <motion.div
              key={news._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: Math.min(index, 7) * 0.06,
              }}
              className="min-w-0"
            >
              <NewsCard
                id={news._id}
                image={news.thumbnail}
                category={news.category?.name}
                title={news.title}
                summary={news.summary}
                date={formatDate(news.publishedAt)}
              />
            </motion.div>
          ))}
        </div>
      )}

    </section>
  );
}

export default LatestNews;
