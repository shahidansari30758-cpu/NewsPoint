import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Globe,
  Cpu,
  Trophy,
  Briefcase,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";

import API from "../api/axios";

const categoryIcons = {
  India: MapPin,
  World: Globe,
  Technology: Cpu,
  Sports: Trophy,
  Business: Briefcase,
};

function CategorySection() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await API.get("/categories");
        setCategories(response.data.categories || []);
      } catch (error) {
        console.log("Category fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">

      {/* Section Heading */}
      <div className="flex items-end justify-between mb-7">
        <div>
          <p className="text-editorial-red text-xs font-bold uppercase tracking-[2px] mb-2">
            Explore Topics
          </p>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-ink">
            Explore Categories
          </h2>
        </div>

        <span className="hidden sm:block text-sm text-slate-500">
          Discover news by topic
        </span>
      </div>

      {/* Loading Skeleton */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col items-center gap-4 animate-pulse"
            >
              <div className="w-14 h-14 rounded-xl bg-slate-200" />
              <div className="h-4 w-24 bg-slate-200 rounded" />
              <div className="h-3 w-16 bg-slate-100 rounded" />
            </div>
          ))}
        </div>
      ) : categories.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
          <p className="text-slate-500">No categories available.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">

          {categories.slice(0, 10).map((category, index) => {
            const Icon = categoryIcons[category.name] || Globe;

            return (
              <motion.div
                key={category._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.07 }}
                whileHover={{ y: -6 }}
                onClick={() =>
                  navigate(`/category/${category.slug}`)
                }
                className="group relative bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col items-center text-center gap-4 cursor-pointer hover:border-editorial-red hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                {/* Background Decoration */}
                <div className="absolute -right-5 -top-5 w-20 h-20 bg-red-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Icon */}
                <div className="relative w-14 h-14 rounded-xl bg-red-50 flex items-center justify-center group-hover:bg-editorial-red transition-colors duration-300">
                  <Icon
                    size={27}
                    className="text-editorial-red group-hover:text-white transition-colors duration-300"
                  />
                </div>

                {/* Category Name */}
                <div className="relative">
                  <h3 className="font-display font-bold text-navy-ink text-base sm:text-lg">
                    {category.name}
                  </h3>

                  <p className="text-xs text-slate-400 mt-1">
                    Explore Stories
                  </p>
                </div>

                <ArrowUpRight
                  size={17}
                  className="absolute top-3 right-3 text-slate-300 group-hover:text-editorial-red transition-colors"
                />
              </motion.div>
            );
          })}

        </div>
      )}
    </section>
  );
}

export default CategorySection;