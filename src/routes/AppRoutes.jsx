import { Routes, Route } from "react-router-dom";

/* Layout */
import MainLayout from "../components/layout/MainLayout";

/* Pages */
import Home from "../Pages/Home/Home";
import Services from "../Pages/Services/Services";
import About from "../Pages/About/About";
import Contact from "../Pages/Contact/Contact";

/* Services Pages */
import Web from "../Pages/Web/Web";
import Uiux from "../Pages/Uiux/Uiux";
import Ai from "../Pages/Ai/Ai";
import Data from "../Pages/Data/Data";
import Marketing from "../Pages/Marketing/Marketing";
import Consulting from "../Pages/Consulting/Consulting";

/* Auth */
import Login from "../Pages/Login/Login";
import Signup from "../Pages/Signup/Signup";

const AppRoutes = () => {
  return (
    <Routes>

      {/* Auth pages (no navbar) */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Pages with Navbar */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />

        {/* Services details */}
        <Route path="/web" element={<Web />} />
        <Route path="/uiux" element={<Uiux />} />
        <Route path="/ai" element={<Ai />} />
        <Route path="/data" element={<Data />} />
        <Route path="/marketing" element={<Marketing />} />
        <Route path="/consulting" element={<Consulting />} />

        {/* Other pages */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

    </Routes>
  );
};

export default AppRoutes;
