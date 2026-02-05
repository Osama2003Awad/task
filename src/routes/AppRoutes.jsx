import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Home from "../Pages/Home/Home";
import About from "../Pages/About/About";
import Services from "../Pages/Services/Services";
import Contact from "../Pages/Contact/Contact";

import Login from "../Pages/Login/Login";
import SignUp from "../Pages/Signup/Signup";

import Navbar from "../components/layout/Navbar/Navbar";

const AppRoutes = () => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const location = useLocation();

  return (
    <>
      {/* Navbar تظهر بعد اللوجين فقط */}
      {isLoggedIn &&
        location.pathname !== "/login" &&
        location.pathname !== "/signup" && <Navbar />}

      <Routes>
        {/* LOGIN */}
        <Route
          path="/login"
          element={isLoggedIn ? <Navigate to="/" /> : <Login />}
        />

        {/* SIGN UP */}
        <Route
          path="/signup"
          element={isLoggedIn ? <Navigate to="/" /> : <SignUp />}
        />

        {/* HOME */}
        <Route
          path="/"
          element={isLoggedIn ? <Home /> : <Navigate to="/login" />}
        />

        {/* ABOUT */}
        <Route
          path="/about"
          element={isLoggedIn ? <About /> : <Navigate to="/login" />}
        />

        {/* SERVICES */}
        <Route
          path="/services"
          element={isLoggedIn ? <Services /> : <Navigate to="/login" />}
        />

        {/* CONTACT */}
        <Route
          path="/contact"
          element={isLoggedIn ? <Contact /> : <Navigate to="/login" />}
        />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </>
  );
};

export default AppRoutes;
