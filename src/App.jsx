import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./sections/Home";
import About from "./sections/About";
import Menu from "./sections/Menu";
import MenuGrid from "./components/MenuGrid";
import MenuDetail from "./components/MenuDetail";
import Reviews from "./sections/Reviews";
import Events from "./sections/Events";
import Contact from "./sections/Contact";
import AllReviews from "./pages/AllReviews";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Home />
            <About />
            <Menu />
            <Reviews />
            <Events />
            <Contact />
          </>
        } />
        <Route path="/menu/:category"         element={<MenuGrid />}   />
        <Route path="/menu/:category/:id"     element={<MenuDetail />} />
        <Route path="/reviews" element={<AllReviews />} />
      </Routes>
    </BrowserRouter>
  );
}