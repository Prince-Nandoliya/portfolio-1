import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AmbientBlueprint from './components/AmbientBlueprint';
import Home from './pages/Home';

const ROUTE_TITLES = {
  '/': 'Prince Nandoliya | Full Stack Developer & MERN Architect',
  '/about': 'About | Prince Nandoliya',
  '/skills': 'Skills & Stack | Prince Nandoliya',
  '/projects': 'Projects & Repositories | Prince Nandoliya',
  '/education': 'Education & Certifications | Prince Nandoliya',
  '/contact': 'Contact | Prince Nandoliya',
};

function RouteTitleUpdater() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] || ROUTE_TITLES['/'];
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slatebg-900 text-white relative selection:bg-steel selection:text-steel-ink flex flex-col justify-between">
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to main content
        </a>

        <div className="scroll-progress-bar" aria-hidden="true" />
        <AmbientBlueprint />
        <RouteTitleUpdater />

        <div className="relative z-10 flex flex-col min-h-screen justify-between">
          <Navbar />

          <main id="main-content" tabIndex={-1} className="flex-grow focus:outline-none">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<Home initialSection="about" />} />
              <Route path="/skills" element={<Home initialSection="skills" />} />
              <Route path="/projects" element={<Home initialSection="projects" />} />
              <Route path="/education" element={<Home initialSection="experience" />} />
              <Route path="/contact" element={<Home initialSection="contact" />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </div>
    </Router>
  );
}
