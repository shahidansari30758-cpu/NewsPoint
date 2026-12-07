
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Newspaper,
  Tags,
  LogOut,
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  Settings,
  Globe,
  ShieldCheck,
  ChevronRight,
  Plus,
  ExternalLink
} from "lucide-react";

function AdminDashboard() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const admin = JSON.parse(localStorage.getItem("adminUser") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    navigate("/admin/login");
  };

  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/admin/dashboard",
      active: true
    },
    {
      name: "Manage News",
      icon: Newspaper,
      path: "/admin/news"
    },
    {
      name: "Categories",
      icon: Tags,
      path: "/admin/categories"
    }
  ];

  const actions = [
    {
      title: "Manage News",
      description: "Create, edit, publish and manage your news articles.",
      icon: Newspaper,
      path: "/admin/news",
      color: "bg-red-50 text-red-600",
      label: "View Articles"
    },
    {
      title: "Manage Categories",
      description: "Organize your news with categories and descriptions.",
      icon: Tags,
      path: "/admin/categories",
      color: "bg-blue-50 text-blue-600",
      label: "View Categories"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-[#111827] text-white flex flex-col transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="h-20 px-6 flex items-center justify-between border-b border-white/10">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">
              News<span className="text-red-500">Point</span>
            </h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] mt-1">
              Administration Panel
            </p>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <div className="px-4 py-7 flex-1">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] px-3 mb-4">
            Workspace
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    navigate(item.path);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                    item.active
                      ? "bg-red-600 text-white shadow-lg shadow-red-900/20"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                  {item.active && (
                    <ChevronRight size={17} className="ml-auto" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-10 px-3">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-4">
              Quick Access
            </p>

            <button
              onClick={() => navigate("/admin/news/create")}
              className="w-full flex items-center gap-3 text-sm text-slate-400 hover:text-white transition"
            >
              <Plus size={18} />
              Create New Article
            </button>
          </div>
        </div>

        {/* Sidebar Bottom */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
            <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center font-bold text-lg">
              {(admin.name || "A").charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold truncate">
                {admin.name || "Administrator"}
              </p>
              <p className="text-xs text-slate-400">Admin Account</p>
            </div>

            <ShieldCheck size={18} className="text-green-400" />
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex-1 min-w-0">

        {/* Topbar */}
        <header className="h-20 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-slate-700"
            >
              <Menu size={24} />
            </button>

            <div>
              <p className="text-xs text-slate-400">
                Workspace / Dashboard
              </p>
              <h2 className="text-lg font-extrabold text-slate-900">
                Dashboard Overview
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => window.open("/", "_blank")}
              className="hidden sm:flex items-center gap-2 border border-slate-200 hover:border-red-300 hover:text-red-600 px-4 py-2 rounded-lg text-sm font-semibold transition"
            >
              <Globe size={16} />
              Visit Website
              <ExternalLink size={14} />
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white px-3 sm:px-4 py-2 rounded-lg text-sm font-bold transition"
            >
              <LogOut size={17} />
              <span className="hidden sm:block">Logout</span>
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8">

          {/* Welcome Banner */}
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#111827] rounded-2xl p-6 sm:p-9 text-white relative overflow-hidden"
          >
            <div className="absolute -right-16 -top-24 w-80 h-80 rounded-full bg-red-600/20 blur-3xl" />
            <div className="absolute right-28 bottom-0 w-40 h-40 rounded-full bg-red-500/10 blur-2xl" />

            <div className="relative max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-3 py-1.5 rounded-full text-xs text-slate-300 mb-5">
                <span className="w-2 h-2 rounded-full bg-green-400" />
                Admin Workspace
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                Welcome back, {admin.name || "Admin"}!
              </h1>

              <p className="text-slate-400 text-sm sm:text-base mt-3 leading-7">
                Manage your NewsPoint platform, publish stories and organize
                your content from one central workspace.
              </p>

              <button
                onClick={() => navigate("/admin/news/create")}
                className="mt-6 inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 px-5 py-3 rounded-lg text-sm font-bold transition shadow-lg shadow-red-900/20"
              >
                <Plus size={18} />
                Create New Article
              </button>
            </div>

            <Newspaper
              size={150}
              className="absolute right-10 bottom-5 text-white/[0.04] hidden md:block"
            />
          </motion.section>

          {/* Section Heading */}
          <div className="mt-10 mb-5">
            <p className="text-xs font-bold text-red-600 uppercase tracking-widest">
              Content Management
            </p>

            <div className="flex items-center justify-between mt-2">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Manage Your Platform
              </h2>

              <span className="text-xs text-slate-400 hidden sm:block">
                Quick access to your tools
              </span>
            </div>
          </div>

          {/* Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {actions.map((action, index) => {
              const Icon = action.icon;

              return (
                <motion.div
                  key={action.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => navigate(action.path)}
                  className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 cursor-pointer hover:border-red-200 hover:shadow-xl hover:shadow-slate-200/60 hover:-translate-y-1 transition duration-300 group"
                >
                  <div className="flex items-start justify-between">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${action.color}`}>
                      <Icon size={27} />
                    </div>

                    <ArrowUpRight
                      size={22}
                      className="text-slate-300 group-hover:text-red-600 transition"
                    />
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-900 mt-6">
                    {action.title}
                  </h3>

                  <p className="text-sm text-slate-500 mt-2 leading-6 max-w-sm">
                    {action.description}
                  </p>

                  <div className="flex items-center gap-2 text-red-600 text-sm font-bold mt-6">
                    {action.label}
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                  <ShieldCheck size={22} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Admin Security
                  </h3>
                  <p className="text-xs text-green-600 font-semibold mt-1">
                    Protected Workspace
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-500 leading-6 mt-5">
                Your admin workspace is protected. Only authorized
                administrators can manage NewsPoint content.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                  <Settings size={22} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Platform Management
                  </h3>
                  <p className="text-xs text-blue-600 font-semibold mt-1">
                    All Tools in One Place
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-500 leading-6 mt-5">
                Manage articles and categories using the tools available
                in your NewsPoint administration panel.
              </p>
            </div>

          </div>

          {/* Footer */}
          <div className="border-t border-slate-200 mt-10 pt-6 pb-4 flex flex-col sm:flex-row justify-between gap-2 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} NewsPoint Admin Panel</p>
            <p>Built for better content management.</p>
          </div>

        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
