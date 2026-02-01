import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import About from "./Pages/About";
import Login from "./Pages/Login";
import Courses from "./Pages/Courses";
import Index from "./Pages/Index";
import Blog from "./Pages/Blog";

function App() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  return (
    <div className={isHome ? "home-page" : ""}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/blog" element={<Blog />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
