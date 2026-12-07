
import { useState } from "react";
import {
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
    ArrowRight,
    Newspaper,
    ShieldCheck,
    Zap,
    Loader2
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import API from "../api/axios";
import { motion } from "framer-motion";

function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!email.trim() || !password) {
            toast.error("Email and password required");
            return;
        }

        try {
            setLoading(true);

            const response = await API.post("/auth/login", {
                email,
                password
            });

            localStorage.setItem("adminToken", response.data.token);

            localStorage.setItem(
                "adminUser",
                JSON.stringify(response.data.user)
            );

            toast.success("Login successful!");

            setTimeout(() => {
                navigate("/admin/dashboard");
            }, 700);

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Login failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-3 sm:p-6">

            <div className="w-full max-w-6xl min-h-[650px] bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-200 overflow-hidden grid lg:grid-cols-2">

                {/* LEFT BRANDING PANEL */}
                <div className="hidden lg:flex flex-col justify-between bg-[#111827] text-white p-12 relative overflow-hidden">

                    {/* Decorative Background */}
                    <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full border border-white/10" />
                    <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full border border-white/10" />
                    <div className="absolute -bottom-40 -left-24 w-96 h-96 rounded-full bg-red-600/10 blur-3xl" />

                    <div className="relative z-10">

                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-red-600 flex items-center justify-center">
                                <Newspaper size={26} />
                            </div>

                            <h1 className="text-2xl font-black tracking-tight">
                                News<span className="text-red-500">Point</span>
                            </h1>
                        </div>

                        <div className="mt-24">
                            <p className="text-red-400 font-bold text-xs tracking-[0.3em] uppercase mb-5">
                                Editorial Control Center
                            </p>

                            <h2 className="text-5xl xl:text-6xl font-black leading-[1.1] tracking-tight">
                                Stories
                                <br />
                                That Matter<span className="text-red-500">.</span>
                            </h2>

                            <p className="text-slate-400 mt-7 text-base leading-8 max-w-md">
                                Manage your newsroom, publish important
                                stories and keep your audience informed
                                with the NewsPoint editorial platform.
                            </p>
                        </div>

                    </div>

                    {/* Feature Highlights */}
                    <div className="relative z-10 space-y-5">

                        <div className="flex items-center gap-4">
                            <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-red-400">
                                <ShieldCheck size={22} />
                            </div>
                            <div>
                                <p className="font-bold text-sm">
                                    Secure Administration
                                </p>
                                <p className="text-xs text-slate-400 mt-1">
                                    Protected access to your CMS
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-red-400">
                                <Zap size={22} />
                            </div>
                            <div>
                                <p className="font-bold text-sm">
                                    Complete Content Control
                                </p>
                                <p className="text-xs text-slate-400 mt-1">
                                    Manage articles and categories
                                </p>
                            </div>
                        </div>

                        <div className="border-t border-white/10 pt-6 text-xs text-slate-500">
                            © {new Date().getFullYear()} NewsPoint. All rights reserved.
                        </div>

                    </div>
                </div>

                {/* RIGHT LOGIN PANEL */}
                <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="w-full max-w-md"
                    >

                        {/* Mobile Logo */}
                        <div className="lg:hidden flex justify-center mb-10">
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-xl bg-red-600 text-white flex items-center justify-center">
                                    <Newspaper size={24} />
                                </div>

                                <h1 className="text-2xl font-black">
                                    News<span className="text-red-600">Point</span>
                                </h1>
                            </div>
                        </div>

                        <div className="mb-9">

                            <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mb-6">
                                <LockKeyhole size={27} />
                            </div>

                            <p className="text-xs font-extrabold tracking-[0.2em] text-red-600 uppercase mb-3">
                                Admin Access
                            </p>

                            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                                Welcome Back<span className="text-red-600">.</span>
                            </h2>

                            <p className="text-slate-500 mt-3 leading-6">
                                Sign in to access your NewsPoint
                                administration dashboard.
                            </p>

                        </div>

                        <form onSubmit={handleLogin} className="space-y-6">

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">
                                    Email Address
                                </label>

                                <div className="relative">
                                    <Mail
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="admin@example.com"
                                        required
                                        autoComplete="username"
                                        className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50/50 outline-none focus:bg-white focus:border-red-500 focus:ring-4 focus:ring-red-50 transition"
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label className="text-sm font-bold text-slate-700">
                                        Password
                                    </label>
                                </div>

                                <div className="relative">
                                    <LockKeyhole
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter your password"
                                        required
                                        autoComplete="current-password"
                                        className="w-full pl-12 pr-12 py-3.5 rounded-xl border border-slate-200 bg-slate-50/50 outline-none focus:bg-white focus:border-red-500 focus:ring-4 focus:ring-red-50 transition"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-600 transition"
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword
                                            ? <EyeOff size={20} />
                                            : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-red-100 group"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 size={19} className="animate-spin" />
                                        Signing In...
                                    </>
                                ) : (
                                    <>
                                        Sign In to Dashboard
                                        <ArrowRight
                                            size={19}
                                            className="group-hover:translate-x-1 transition"
                                        />
                                    </>
                                )}
                            </button>

                        </form>

                        {/* Security Info */}
                        <div className="mt-8 flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
                            <ShieldCheck
                                size={19}
                                className="text-emerald-600 shrink-0 mt-0.5"
                            />

                            <p className="text-xs text-slate-500 leading-5">
                                This area is restricted to authorized
                                administrators. Your login credentials
                                are protected.
                            </p>
                        </div>

                        <p className="text-center text-xs text-slate-400 mt-8">
                            NewsPoint Admin Panel
                        </p>

                    </motion.div>
                </div>

            </div>
        </div>
    );
}

export default AdminLogin;
