import { Route, Routes, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthProvider.jsx";
import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import Blogs from "./pages/Blogs.jsx";
import Footer from "./components/Footer.jsx";
import Creators from "./home/Creators.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";

const App = () => {
  const location = useLocation();

  const hideNavbarFooter = ["/dashboard", "/login", "/register"].includes(
    location.pathname,
  );
  const { blogs } = useAuth();
  console.log(blogs);
  return (
    <div>
      {!hideNavbarFooter && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/creators" element={<Creators />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
      {!hideNavbarFooter && <Footer />}
    </div>
  );
};
export default App;
