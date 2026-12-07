import "./App.css";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminNews from "./pages/AdminNews";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SearchResults from "./pages/SearchResults";
import BreakingNews from "./components/BreakingNews";
import CategorySection from "./components/CategorySection";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import LatestNews from "./components/LatestNews";
import Navbar from "./components/Navbar";
import NewsDetails from "./pages/NewsDetails";
import CategoryNews from "./pages/CategoryNews";
import PopularNews from "./components/PopularNews";
import CreateNews from "./pages/CreateNews";
import EditNews from "./pages/EditNews";
import AdminCategories from "./pages/AdminCategories";


function Home() {
  return (
    <>
      <Navbar />
      <BreakingNews />
      <Hero />
      <LatestNews />
      <PopularNews />
      <CategorySection />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/news/:id" element={<NewsDetails />} />
        <Route path="/category/:slug" element={<CategoryNews />} />
        <Route path="/search" element={<SearchResults />} />

        {/* Admin Login */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected Admin Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/news" element={<AdminNews />} />
          <Route path="/admin/news/create" element={<CreateNews />} />
          <Route path="/admin/news/edit/:id" element={<EditNews />} />
          <Route path="/admin/categories" element={<AdminCategories />} />
        </Route>

        {/* 404 Route */}
        <Route
          path="*"
          element={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-6xl font-extrabold text-red-600">404</h1>
                <p className="text-xl font-semibold mt-3">Page Not Found</p>
                <a href="/" className="text-red-600 mt-4 inline-block">
                  Go to Home
                </a>
              </div>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;