import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import Coffees from "./pages/Coffees";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import Layout from "../src/layout/Layout";

const App = () => {
  return (
    <Routes>
      <Route element={<Layout/>}>
      <Route path="/" element={<Home />} />
      <Route path="/coffees" element={<Coffees />} />
      <Route path="/about-us" element={<AboutUs />} />
      <Route path="/contact-us" element={<ContactUs />} />
      </Route>
    </Routes>
  );
};

export default App;
