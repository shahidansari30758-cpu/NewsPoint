
import { useEffect, useState } from "react";
import { ArrowRight, Clock3, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import API from "../api/axios";

function Hero() {
  const [featuredNews, setFeaturedNews] = useState(null);
  const [headlines, setHeadlines] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchHeroNews = async () => {
      try {
        const [featuredResponse, latestResponse] = await Promise.all([
          API.get("/news/featured"),
          API.get("/news"),
        ]);

        const featured = featuredResponse.data.news[0] || null;

        setFeaturedNews(featured);

        const latest = latestResponse.data.news.filter(
          (news) => news._id !== featured?._id
        );

        setHeadlines(latest.slice(0, 3));
      } catch (error) {
        console.log("Hero news error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHeroNews();
  }, []);

  const formatDate = (date) => {
    if (!date) return "Latest Update";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6 animate-pulse">
          <div className="lg:col-span-2 h-[420px] bg-slate-200 rounded-xl" />
          <div className="h-[420px] bg-slate-200 rounded-xl" />
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-8 md:py-10">

      {/* Section Heading */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-1 h-7 bg-editorial-red rounded-full" />

          <div>
            <p className="text-[10px] font-mono tracking-widest text-editorial-red font-bold uppercase">
              Today's Coverage
            </p>

            <h2 className="text-xl md:text-2xl font-extrabold text-navy-ink">
              Top Stories
            </h2>
          </div>
        </div>

        <span className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-500">
          <TrendingUp size={15} className="text-editorial-red" />
          Latest Headlines
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Main Featured Story */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          onClick={() =>
            featuredNews && navigate(`/news/${featuredNews._id}`)
          }
          className="lg:col-span-2 relative min-h-[380px] md:min-h-[480px] rounded-xl overflow-hidden bg-navy-ink group cursor-pointer"
        >
          {featuredNews ? (
            <>
              <img
                src={featuredNews.thumbnail}
                alt={featuredNews.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

              <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-9">

                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-editorial-red text-white px-3 py-1.5 rounded text-[10px] font-extrabold tracking-wider uppercase">
                    Featured Story
                  </span>

                  {featuredNews.category?.name && (
                    <span className="text-white text-xs font-bold uppercase tracking-wider">
                      {featuredNews.category.name}
                    </span>
                  )}
                </div>

                <h1 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-[42px] leading-tight font-bold text-white max-w-3xl">
                  {featuredNews.title}
                </h1>

                <p className="text-sm md:text-base text-slate-200 mt-4 max-w-2xl line-clamp-2">
                  {featuredNews.summary}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 mt-6">

                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <Clock3 size={14} />
                    {formatDate(featuredNews.publishedAt)}
                  </div>

                  <span className="flex items-center gap-2 text-sm font-bold text-white group-hover:text-red-400 transition-colors">
                    Read Full Story
                    <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                  </span>

                </div>
              </div>
            </>
          ) : (
            <p className="text-white p-6">
              No featured news available.
            </p>
          )}
        </motion.article>

        {/* Top Headlines */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 md:p-6">

          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <h3 className="font-display text-xl font-bold text-navy-ink">
              Top Headlines
            </h3>

            <span className="text-[10px] font-mono text-editorial-red font-bold tracking-wider">
              TOP 03
            </span>
          </div>

          <div className="divide-y divide-slate-100">

            {headlines.length > 0 ? (
              headlines.map((news, index) => (
                <motion.article
                  key={news._id}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  onClick={() => navigate(`/news/${news._id}`)}
                  className="group flex gap-4 py-5 cursor-pointer"
                >
                  <div className="shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden bg-slate-100">
                    <img
                      src={news.thumbnail}
                      alt={news.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-center">

                    <span className="text-[10px] font-extrabold text-editorial-red uppercase tracking-wider">
                      {news.category?.name || "News"}
                    </span>

                    <h4 className="font-display font-bold text-sm md:text-base leading-snug text-navy-ink mt-1 line-clamp-3 group-hover:text-editorial-red transition-colors">
                      {news.title}
                    </h4>

                    <span className="flex items-center gap-1.5 text-[10px] text-slate-400 mt-2">
                      <Clock3 size={11} />
                      {formatDate(news.publishedAt)}
                    </span>

                  </div>
                </motion.article>
              ))
            ) : (
              <p className="text-sm text-slate-500 py-8">
                No more headlines available.
              </p>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
