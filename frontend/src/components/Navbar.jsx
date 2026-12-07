
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Clock3,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import API from "../api/axios";

function Navbar() {
  const [showSearch, setShowSearch] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const [categories, setCategories] = useState([]);
  const [showCategories, setShowCategories] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const navigate = useNavigate();

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await API.get("/categories");
        setCategories(response.data.categories || []);
      } catch (error) {
        console.log("Navbar categories error:", error);
      }
    };

    fetchCategories();
  }, []);

  // Live search
  useEffect(() => {
    if (searchText.trim().length < 2) {
      setSuggestions([]);
      setLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setLoading(true);

        const response = await API.get(
          `/news?search=${encodeURIComponent(searchText)}&limit=5`
        );

        setSuggestions(response.data.news || []);
      } catch (error) {
        console.log("Search suggestion error:", error);
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [searchText]);

  // Search submit
  const handleSearch = (e) => {
    e.preventDefault();

    if (!searchText.trim()) return;

    navigate(`/search?q=${encodeURIComponent(searchText)}`);

    setSearchText("");
    setSuggestions([]);
    setShowSearch(false);
    setShowMobileMenu(false);
  };

  // Open news
  const openNews = (id) => {
    navigate(`/news/${id}`);

    setSearchText("");
    setSuggestions([]);
    setShowSearch(false);
    setShowMobileMenu(false);
  };

  // Open category
  const openCategory = (slug) => {
    navigate(`/category/${slug}`);

    setShowCategories(false);
    setShowMobileMenu(false);
  };

  // Go home
  const goHome = () => {
    navigate("/");
    setShowMobileMenu(false);
    setShowCategories(false);
  };

  return (
    <header className="relative z-50 bg-white">

      {/* Top Information Bar */}
      <div className="hidden md:block bg-[#111827] text-white">
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center text-xs">
          <p className="text-slate-300">
            Your daily source for trusted news and updates.
          </p>

          <div className="flex items-center gap-2 text-slate-300">
            <Clock3 size={13} />
            <span>NewsPoint | Stay Informed</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4">

        <div className="h-20 flex items-center justify-between gap-5">

          {/* Logo */}
          <button
            onClick={goHome}
            className="shrink-0 text-left"
          >
            <span className="font-display text-3xl font-extrabold tracking-tight text-editorial-red">
              News<span className="text-navy-ink">Point</span>
            </span>

            <span className="hidden sm:block text-[9px] tracking-[3px] font-mono text-slate-500 mt-0.5">
              THE WORLD IN FOCUS
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 font-bold text-sm text-slate-700">

            <button
              onClick={goHome}
              className="hover:text-editorial-red transition-colors"
            >
              Home
            </button>

            {categories.slice(0, 4).map((category) => (
              <button
                key={category._id}
                onClick={() => openCategory(category.slug)}
                className="hover:text-editorial-red transition-colors whitespace-nowrap"
              >
                {category.name}
              </button>
            ))}

            {/* More Categories */}
            {categories.length > 4 && (
              <div className="relative">

                <button
                  onClick={() => setShowCategories(!showCategories)}
                  className="flex items-center gap-1 hover:text-editorial-red transition-colors"
                >
                  More

                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-300 ${
                      showCategories ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {showCategories && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full right-0 mt-5 w-60 bg-white border border-slate-100 shadow-xl rounded-xl overflow-hidden"
                    >
                      {categories.slice(4).map((category) => (
                        <button
                          key={category._id}
                          onClick={() => openCategory(category.slug)}
                          className="block w-full text-left px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-red-50 hover:text-editorial-red transition-colors"
                        >
                          {category.name}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            )}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">

            {/* Search */}
            <div className="relative">

              <button
                onClick={() => {
                  setShowSearch(!showSearch);
                  setSearchText("");
                  setSuggestions([]);
                }}
                className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${
                  showSearch
                    ? "bg-red-50 text-editorial-red"
                    : "bg-slate-100 text-slate-700 hover:bg-red-50 hover:text-editorial-red"
                }`}
              >
                {showSearch ? <X size={20} /> : <Search size={20} />}
              </button>

              <AnimatePresence>
                {showSearch && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
className="fixed left-4 right-4 top-[72px] w-auto bg-white border border-slate-200 shadow-2xl rounded-xl overflow-hidden z-50 sm:absolute sm:left-auto sm:right-0 sm:top-14 sm:w-[min(90vw,400px)]"                  >

                    <form
                      onSubmit={handleSearch}
                      className="p-3 flex gap-2"
                    >
                      <input
                        type="text"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        placeholder="Search latest news..."
                        autoFocus
                        className="flex-1 min-w-0 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-editorial-red"
                      />

                      <button
                        type="submit"
                        className="bg-editorial-red text-white px-4 rounded-lg hover:bg-red-700 transition-colors"
                      >
                        <Search size={19} />
                      </button>
                    </form>

                    {searchText.trim().length >= 2 && (
                      <div className="border-t border-slate-100">

                        <p className="px-4 py-3 text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                          Search Suggestions
                        </p>

                        {loading ? (
                          <p className="p-5 text-center text-sm text-slate-500">
                            Searching news...
                          </p>
                        ) : suggestions.length > 0 ? (
                          <>
                            {suggestions.map((item) => (
                              <button
                                key={item._id}
                                onClick={() => openNews(item._id)}
                                className="w-full flex items-center gap-3 p-3 text-left hover:bg-slate-50 border-t border-slate-100 transition-colors"
                              >
                                <img
                                  src={item.thumbnail}
                                  alt={item.title}
                                  className="w-16 h-14 object-cover rounded-lg"
                                />

                                <div className="flex-1 min-w-0">
                                  <p className="text-[10px] font-bold text-editorial-red uppercase">
                                    {item.category?.name}
                                  </p>

                                  <p className="text-sm font-bold text-slate-800 line-clamp-2">
                                    {item.title}
                                  </p>
                                </div>
                              </button>
                            ))}

                            <button
                              onClick={handleSearch}
                              className="w-full p-3 flex items-center justify-center gap-2 text-sm font-bold text-editorial-red hover:bg-red-50 transition-colors"
                            >
                              View All Results
                              <ArrowRight size={16} />
                            </button>
                          </>
                        ) : (
                          <p className="p-5 text-center text-sm text-slate-500">
                            No news found.
                          </p>
                        )}

                      </div>
                    )}

                  </motion.div>
                )}
              </AnimatePresence>

            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 hover:bg-red-50 hover:text-editorial-red transition-colors"
            >
              {showMobileMenu ? <X size={22} /> : <Menu size={22} />}
            </button>

          </div>
        </div>

        {/* Desktop Category Border */}
        <div className="hidden lg:block border-t border-slate-100" />

      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {showMobileMenu && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-5 py-4 space-y-1">

              <button
                onClick={goHome}
                className="w-full text-left px-4 py-3 rounded-lg font-bold hover:bg-red-50 hover:text-editorial-red transition-colors"
              >
                Home
              </button>

              <button
                onClick={() => setShowCategories(!showCategories)}
                className="w-full flex justify-between items-center px-4 py-3 rounded-lg font-bold hover:bg-red-50 transition-colors"
              >
                Categories

                <ChevronDown
                  size={18}
                  className={`transition-transform duration-300 ${
                    showCategories ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {showCategories && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="ml-5 pl-4 border-l-2 border-red-200 overflow-hidden"
                  >
                    {categories.map((category) => (
                      <button
                        key={category._id}
                        onClick={() => openCategory(category.slug)}
                        className="block w-full text-left py-3 text-sm text-slate-600 hover:text-editorial-red transition-colors"
                      >
                        {category.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}

export default Navbar;
