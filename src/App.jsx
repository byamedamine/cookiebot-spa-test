import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CookieDeclaration from "./pages/CookieDeclaration";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cookie-declaration" element={<CookieDeclaration />} />
        </Routes>
      </main>
      <footer>Cookiebot SPA Bug Test &mdash; Internal QA Only</footer>
    </div>
  );
}