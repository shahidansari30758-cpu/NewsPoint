
import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  Search,
  TrendingUp,
  Flame,
  Newspaper,
  ArrowRight,
  SearchX,
  Sparkles
} from "lucide-react";
import { motion } from "framer-motion";

import API from "../api/axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import NewsCard from "../components/NewsCard";

function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const [news, setNews] = useState([]);
  const [popularNews, setPopularNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    const fetchSearchResults = async () => {
      setLoading(true);
      setError(false);

      try {
        const [searchResponse, popularResponse] = await Promise.all([
          API.get(`/news?search=${encodeURIComponent(query)}`),
          API.get("/news/popular")
        ]);

        if (!active) return;

        setNews(searchResponse.data.news || []);
        setPopularNews(popularResponse.data.news || []);

      } catch (error) {
        console.log("Search error:", error);

        if (active) {
          setNews([]);
          setError(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    if (query.trim()) {
      fetchSearchResults();
    } else {
      setNews([]);
      setLoading(false);
    }

    return () => {
      active = false;
    };
  }, [query]);

  const SkeletonCard = () => (
    <div className="animate-pulse">
      <div className="aspect-[16/10] bg-slate-200 rounded-xl mb-4" />
      <div className="h-3 w-20 bg-slate-200 rounded mb-3" />
      <div className="h-5 w-full bg-slate-200 rounded mb-2" />
      <div className="h-5 w-4/5 bg-slate-200 rounded mb-3" />
      <div className="h-3 w-2/3 bg-slate-200 rounded" />
    </div>
  );

  return (
    <>
      <Navbar />

      <main className="bg-[#F8FAFC] min-h-screen">

        {/* Search Header */}
        <section className="bg-[#111827] text-white relative overflow-hidden">
          <div className="absolute -right-20 -top-28 w-96 h-96 bg-red-600/20 blur-3xl rounded-full" />
          <div className="absolute -left-20 -bottom-32 w-80 h-80 bg-red-600/10 blur-3xl rounded-full" />

          <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-2 text-red-400 text-xs font-bold uppercase tracking-[0.2em] mb-5">
                <Search size={15} />
                NewsPoint Search
              </div>

              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
                Discover Stories<span className="text-red-500">.</span>
              </h1>

              <p className="text-slate-400 mt-4 text-sm md:text-base">
                Find the latest news, stories and updates from NewsPoint.
              </p>

              <div className="mt-8 max-w-2xl bg-white/10 border border-white/15 rounded-xl p-4 md:p-5">
                <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-2">
                  Your Search
                </p>

                <div className="flex items-center gap-3">
                  <Search className="text-red-400 shrink-0" size={22} />

                  <h2 className="text-lg md:text-2xl font-bold break-all">
                    {query || "No search keyword"}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-6 text-sm text-slate-400">
                <Sparkles size={16} className="text-red-400" />
                {loading
                  ? "Searching for stories..."
                  : `${news.length} results found`}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Search Results */}
        <section className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

            {/* Results Grid */}
            <div className="lg:col-span-9">

              <div className="flex items-end justify-between border-b border-slate-200 pb-4 mb-7">
                <div>
                  <div className="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-widest mb-2">
                    <span className="w-2 h-2 rounded-full bg-red-600" />
                    Search Feed
                  </div>

                  <h2 className="text-2xl font-extrabold text-[#111827]">
                    {loading ? "Finding Stories" : "Search Results"}
                  </h2>
                </div>

                {!loading && (
                  <span className="text-sm text-slate-500 hidden sm:block">
                    {news.length} articles
                  </span>
                )}
              </div>

              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-7">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <SkeletonCard key={index} />
                  ))}
                </div>
              ) : error ? (
                <div className="bg-white border border-red-100 rounded-2xl p-10 text-center">
                  <SearchX size={38} className="text-red-400 mx-auto mb-4" />

                  <h3 className="text-xl font-extrabold text-slate-800">
                    Search Failed
                  </h3>

                  <p className="text-slate-500 text-sm mt-2">
                    We couldn't load the search results. Please try again.
                  </p>
                </div>
              ) : !query.trim() ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
                  <Search size={38} className="text-red-400 mx-auto mb-4" />

                  <h3 className="text-xl font-extrabold text-slate-800">
                    What are you looking for?
                  </h3>

                  <p className="text-slate-500 text-sm mt-2">
                    Enter a keyword in the search bar to discover news.
                  </p>

                  <Link
                    to="/"
                    className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg text-sm font-bold mt-6 transition"
                  >
                    Explore Homepage
                    <ArrowRight size={16} />
                  </Link>
                </div>
              ) : news.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-10 md:p-16 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-5">
                    <SearchX size={30} className="text-red-500" />
                  </div>

                  <h3 className="text-xl md:text-2xl font-extrabold text-slate-800">
                    No Stories Found
                  </h3>

                  <p className="text-slate-500 text-sm mt-3 max-w-md mx-auto leading-6">
                    We couldn't find any news matching "{query}".
                    Try different keywords or check your spelling.
                  </p>

                  <Link
                    to="/"
                    className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg text-sm font-bold mt-6 transition"
                  >
                    Browse Latest News
                    <ArrowRight size={16} />
                  </Link>
                </div>
              ) : (
                <motion.div
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: {},
                    show: {
                      transition: { staggerChildren: 0.08 }
                    }
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-7"
                >
                  {news.map((item) => (
                    <motion.div
                      key={item._id}
                      variants={{
                        hidden: { opacity: 0, y: 20 },
                        show: { opacity: 1, y: 0 }
                      }}
                    >
                      <NewsCard
                        id={item._id}
                        image={item.thumbnail}
                        category={item.category?.name}
                        title={item.title}
                        summary={item.summary}
                        date={
                          item.publishedAt
                            ? new Date(item.publishedAt).toLocaleDateString("en-IN")
                            : ""
                        }
                      />
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-3 space-y-8">

              {/* Popular News */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
                  <div>
                    <div className="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider mb-1">
                      <Flame size={15} />
                      Trending
                    </div>

                    <h3 className="text-lg font-extrabold text-slate-900">
                      Popular News
                    </h3>
                  </div>

                  <TrendingUp size={21} className="text-red-500" />
                </div>

                <div className="space-y-5">
                  {popularNews.slice(0, 5).map((item, index) => (
                    <Link
                      key={item._id}
                      to={`/news/${item._id}`}
                      className="flex gap-3 group"
                    >
                      <span className="text-2xl font-black text-slate-200 group-hover:text-red-500 transition">
                        0{index + 1}
                      </span>

                      <div>
                        <p className="text-sm font-bold text-slate-800 leading-5 group-hover:text-red-600 transition line-clamp-3">
                          {item.title}
                        </p>

                        <span className="text-xs text-slate-400 mt-2 block">
                          {item.views || 0} Views
                        </span>
                      </div>
                    </Link>
                  ))}

                  {popularNews.length === 0 && (
                    <p className="text-sm text-slate-400">
                      No trending stories available.
                    </p>
                  )}
                </div>
              </div>

              {/* Explore News */}
              <div className="bg-[#111827] rounded-2xl p-6 text-white relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-red-600/20 rounded-full blur-2xl" />

                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center mb-5">
                    <Newspaper size={20} />
                  </div>

                  <h3 className="text-xl font-extrabold leading-7">
                    More Stories. More Perspectives.
                  </h3>

                  <p className="text-slate-400 text-sm leading-6 mt-3">
                    Explore more updates and discover stories that matter.
                  </p>

                  <Link
                    to="/"
                    className="flex items-center justify-center gap-2 w-full bg-red-600 hover:bg-red-700 text-white rounded-lg py-3 text-sm font-bold mt-6 transition"
                  >
                    Explore News
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default SearchResults;
