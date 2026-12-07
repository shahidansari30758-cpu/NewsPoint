
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Clock, ArrowRight, Eye } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function NewsCard({ id, image, category, title, summary, date }) {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Original Small Card */}
      <article
        onClick={() => navigate(`/news/${id}`)}
        className="h-full bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm cursor-pointer"
      >
        <div className="relative h-52 overflow-hidden bg-slate-100">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover"
          />

          <span className="absolute top-3 left-3 bg-editorial-red text-white text-[10px] font-bold uppercase px-3 py-1.5 rounded">
            {category || "News"}
          </span>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Clock size={13} />
            {date || "Latest Update"}
          </div>

          <h3 className="font-display text-lg font-bold mt-2 text-navy-ink line-clamp-2">
            {title}
          </h3>

          <p className="text-sm text-slate-600 mt-2 line-clamp-2">
            {summary}
          </p>

          <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
            <span className="text-xs font-bold text-editorial-red">
              Read Story <ArrowRight size={13} className="inline" />
            </span>
            <Eye size={15} className="text-slate-400" />
          </div>
        </div>
      </article>

      {/* Floating Preview */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 15 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="hidden sm:block absolute z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] max-w-[90vw] bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden"
          >
            {/* Preview Image */}
            <div className="relative h-52 overflow-hidden">
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

              <span className="absolute bottom-4 left-4 bg-editorial-red text-white text-[10px] font-bold uppercase px-3 py-1.5 rounded">
                {category || "News"}
              </span>
            </div>

            {/* Preview Content */}
            <div className="p-5">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Clock size={14} />
                {date || "Latest Update"}
              </div>

              <h3 className="font-display text-xl font-bold text-navy-ink mt-3 leading-snug">
                {title}
              </h3>

              <p className="text-sm text-slate-600 mt-3 leading-relaxed line-clamp-5">
                {summary || "No summary available."}
              </p>

              <button
                onClick={(event) => {
                  event.stopPropagation();
                  navigate(`/news/${id}`);
                }}
                className="w-full mt-5 bg-editorial-red hover:bg-red-700 text-white rounded-lg py-3 flex items-center justify-center gap-2 text-sm font-bold transition-colors"
              >
                Read Full Story
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default NewsCard;
