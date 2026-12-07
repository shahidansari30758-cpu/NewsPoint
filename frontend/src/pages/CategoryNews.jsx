
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  TrendingUp, 
  Newspaper, 
  ArrowRight, 
  Flame,
  CalendarDays,
  ArrowLeft
} from "lucide-react";
import { motion } from "framer-motion";

import API from "../api/axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import NewsCard from "../components/NewsCard";

function CategoryNews() {
  const { slug } = useParams();

  const [news, setNews] = useState([]);
  const [popularNews, setPopularNews] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchCategoryNews = async () => {
      setLoading(true);
      setError(false);

      try {
        const [categoryResponse, popularResponse] = await Promise.all([
          API.get("/categories"),
          API.get("/news/popular")
        ]);

        const category = categoryResponse.data.categories.find(
          (item) => item.slug === slug
        );

        setPopularNews(popularResponse.data.news || []);

        if (!category) {
          setCategoryName("");
          setNews([]);
          return;
        }

        setCategoryName(category.name);

        const newsResponse = await API.get(
          `/news?category=${category._id}`
        );

        setNews(newsResponse.data.news || []);

      } catch (error) {
        console.log("Category news error:", error);
        setError(true);
        setNews([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryNews();
  }, [slug]);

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

        {/* Category Header */}
        <section className="bg-[#111827] text-white overflow-hidden relative">
          <div className="absolute -right-20 -top-28 w-96 h-96 bg-red-600/20 blur-3xl rounded-full" />
          <div className="absolute -left-20 -bottom-32 w-80 h-80 bg-red-600/10 blur-3xl rounded-full" />

          <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 relative">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-8 transition"
            >
              <ArrowLeft size={16} />
              Back to Home
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-2 text-red-400 text-xs font-bold uppercase tracking-[0.2em] mb-4">
                <span className="w-8 h-[2px] bg-red-500" />
                Explore Category
              </div>

              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight capitalize">
                {categoryName || slug?.replaceAll("-", " ") || "Category"}
                <span className="text-red-500">.</span>
              </h1>

              <p className="text-slate-400 mt-4 max-w-xl text-sm md:text-base leading-7">
                Explore the latest updates, top stories and important
                developments from this category, all in one place.
              </p>

              <div className="flex items-center gap-3 mt-7">
                <div className="bg-white/10 border border-white/10 rounded-lg px-4 py-2 flex items-center gap-2">
                  <Newspaper size={17} className="text-red-400" />
                  <span className="text-sm font-semibold">
                    {loading ? "..." : `${news.length} Stories`}
                  </span>
                </div>

                <div className="bg-white/10 border border-white/10 rounded-lg px-4 py-2 flex items-center gap-2">
                  <CalendarDays size={17} className="text-red-400" />
                  <span className="text-sm font-semibold">Latest Updates</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <section className="max-w-7xl mx-auto px-4 py-12">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

            {/* News Grid */}
            <div className="lg:col-span-9">

              <div className="flex items-end justify-between border-b border-slate-200 pb-4 mb-7">
                <div>
                  <div className="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-widest mb-2">
                    <span className="w-2 h-2 rounded-full bg-red-600" />
                    Category Feed
                  </div>

                  <h2 className="text-2xl font-extrabold text-[#111827]">
                    Latest Stories
                  </h2>
                </div>

                <span className="text-sm text-slate-500 hidden sm:block">
                  {loading ? "Loading..." : `${news.length} articles found`}
                </span>
              </div>

              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-7">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <SkeletonCard key={index} />
                  ))}
                </div>
              ) : error ? (
                <div className="bg-white border border-red-100 rounded-2xl p-10 text-center">
                  <Newspaper size={36} className="text-red-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-slate-800">
                    Something went wrong
                  </h3>
                  <p className="text-slate-500 text-sm mt-2">
                    News could not be loaded. Please refresh the page.
                  </p>
                </div>
              ) : news.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-10 md:p-16 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-5">
                    <Newspaper size={30} className="text-red-500" />
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-800">
                    No Stories Found
                  </h3>

                  <p className="text-slate-500 text-sm mt-2">
                    There are currently no published stories in this category.
                  </p>

                  <Link
                    to="/"
                    className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg text-sm font-bold mt-6 transition"
                  >
                    Explore Homepage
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
                        category={item.category?.name || categoryName}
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

              {/* Trending News */}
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

              {/* Newsletter Style Box */}
              <div className="bg-[#111827] rounded-2xl p-6 text-white relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-red-600/20 rounded-full blur-2xl" />

                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center mb-5">
                    <Newspaper size={20} />
                  </div>

                  <h3 className="text-xl font-extrabold leading-7">
                    Stay Updated With NewsPoint
                  </h3>

                  <p className="text-slate-400 text-sm leading-6 mt-3">
                    Discover the latest stories and important updates every day.
                  </p>

                  <Link
                    to="/"
                    className="flex items-center justify-center gap-2 w-full bg-red-600 hover:bg-red-700 text-white rounded-lg py-3 text-sm font-bold mt-6 transition"
                  >
                    Explore More News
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

export default CategoryNews;
