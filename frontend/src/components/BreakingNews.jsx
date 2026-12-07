
import { useEffect, useState } from "react";
import { Zap } from "lucide-react";
import { motion } from "framer-motion";
import API from "../api/axios";

function BreakingNews() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    const fetchBreakingNews = async () => {
      try {
        const response = await API.get("/news");
        setNews(response.data.news.slice(0, 5));
      } catch (error) {
        console.log("Breaking news error:", error);
      }
    };

    fetchBreakingNews();
  }, []);

  return (
    <section className="bg-navy-ink text-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-stretch">

        {/* Breaking News Label */}
        <div className="relative z-10 shrink-0 bg-editorial-red flex items-center gap-2 px-4 md:px-6 py-3">
          <Zap size={17} fill="white" />

          <span className="text-[11px] md:text-xs font-extrabold tracking-wider whitespace-nowrap">
            BREAKING NEWS
          </span>
        </div>

        {/* News Headlines */}
        <div className="flex-1 min-w-0 flex items-center overflow-hidden">

          {news.length > 0 ? (
            <motion.div
              className="flex w-max"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {[0, 1].map((group) => (
                <div
                  key={group}
                  className="flex shrink-0 items-center"
                  aria-hidden={group === 1}
                >
                  {news.map((item) => (
                    <div
                      key={`${group}-${item._id}`}
                      className="flex items-center gap-3 px-6"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-editorial-red shrink-0" />

                      <p className="text-xs md:text-sm font-semibold whitespace-nowrap text-slate-200">
                        {item.title}
                      </p>
                    </div>
                  ))}
                </div>
              ))}
            </motion.div>
          ) : (
            <p className="px-5 text-xs text-slate-400">
              No breaking news available.
            </p>
          )}

        </div>
      </div>
    </section>
  );
}

export default BreakingNews;
