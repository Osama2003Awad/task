import { Routes, Route } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import Home from "../Pages/Home/Home";
import Services from "../Pages/Services/Services";
import About from "../Pages/About/About";
import Contact from "../Pages/Contact/Contact";
import Web from "../Pages/Web/Web";
import Uiux from "../Pages/Uiux/Uiux";
import Ai from "../Pages/Ai/Ai";
import Data from "../Pages/Data/Data";
import Marketing from "../Pages/Marketing/Marketing";
import Consulting from "../Pages/Consulting/Consulting";
import Login from "../Pages/Login/Login";
import Signup from "../Pages/Signup/Signup";
import NotFound from "../Pages/NotFound/NotFound";
import ChooseRole from "../Pages/ChooseRole/ChooseRole";
import LoginUser from "../Pages/LoginUser/LoginUser";
import LoginAdmin from "../Pages/LoginAdmin/LoginAdmin";

const AppRoutes = () => {
  return (
    <Routes>

      {/* Auth pages (no navbar) */}
     <Route path="/login" element={<ChooseRole />} />
<Route path="/login/user" element={<LoginUser />} />
<Route path="/login/admin" element={<LoginAdmin />} />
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

      {/* Not Found (NO Navbar) */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
};

export default AppRoutes;
