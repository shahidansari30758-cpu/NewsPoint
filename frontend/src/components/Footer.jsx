import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";

import API from "../api/axios";

function Footer() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await API.get("/categories");
        setCategories(response.data.categories || []);
      } catch (error) {
        console.log("Footer categories error:", error);
      }
    };

    fetchCategories();
  }, []);

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ];

 
  return (
    <footer className="bg-navy-ink text-white mt-16">

      {/* Red Top Border */}
      <div className="h-1 bg-editorial-red" />

      <div className="max-w-7xl mx-auto px-4">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14">

          {/* Brand Section */}
          <div>
            <h2
              onClick={() => navigate("/")}
              className="font-display text-3xl font-extrabold cursor-pointer"
            >
              News<span className="text-editorial-red">Point</span>
              <span className="text-editorial-red">.</span>
            </h2>

            <p className="text-slate-400 mt-5 text-sm leading-7 max-w-xs">
              Your trusted source for the latest news, breaking updates and
              stories from around the world. Stay informed with NewsPoint.
            </p>

            {/* Social Links */}
            
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => navigate(link.path)}
                    className="group flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    <ArrowUpRight
                      size={14}
                      className="text-editorial-red group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display text-lg font-bold mb-6">
              Categories
            </h3>

            {categories.length > 0 ? (
              <ul className="space-y-4">
                {categories.slice(0, 5).map((category) => (
                  <li key={category._id}>
                    <button
                      onClick={() =>
                        navigate(`/category/${category.slug}`)
                      }
                      className="group flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      <ArrowUpRight
                        size={14}
                        className="text-editorial-red group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                      />
                      {category.name}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="space-y-4 animate-pulse">
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="h-3 w-24 bg-white/10 rounded"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="font-display text-lg font-bold mb-6">
              Contact Us
            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 shrink-0 rounded-lg bg-white/5 flex items-center justify-center text-editorial-red">
                  <Mail size={17} />
                </div>

                <div>
                  <p className="text-xs text-slate-500 mb-1">
                    Email Address
                  </p>
                  <p className="text-sm text-slate-300 break-all">
                    contact@newspoint.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 shrink-0 rounded-lg bg-white/5 flex items-center justify-center text-editorial-red">
                  <Phone size={17} />
                </div>

                <div>
                  <p className="text-xs text-slate-500 mb-1">
                    Phone Number
                  </p>
                  <p className="text-sm text-slate-300">
                    +91 00000 00000
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 shrink-0 rounded-lg bg-white/5 flex items-center justify-center text-editorial-red">
                  <MapPin size={17} />
                </div>

                <div>
                  <p className="text-xs text-slate-500 mb-1">
                    Location
                  </p>
                  <p className="text-sm text-slate-300">
                    India
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">

          <p className="text-xs text-slate-500 text-center">
            © {new Date().getFullYear()} NewsPoint. All rights reserved.
          </p>

          <p className="text-xs text-slate-500">
            Designed for readers. Built for stories.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;