import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import ContactPage from './components/pages/ContactPage/ContactPage';
import AboutPage from './components/pages/AboutPage/AboutPage';
import HomePage from './components/pages/HomePage/HomePage';

import myLogo from './assets/innolinx.jpg';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Apply or remove the 'dark' class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <header className="bg-yellow-100 dark:bg-yellow-300 shadow-md">
          <nav className="flex items-center justify-between px-8 py-6">
            {/* Logo on the left */}
            <div className="flex-shrink-0">
              <img className="w-60" src={myLogo} alt="My Logo" />
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center gap-6">
              <Link
                to="/"
                className="bg-blue-200 dark:bg-blue-700 text-blue-900 dark:text-white text-lg px-6 py-3 rounded-md hover:bg-blue-300 dark:hover:bg-blue-600 transition duration-200 font-semibold min-w-[120px] text-center"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="bg-blue-200 dark:bg-blue-700 text-blue-900 dark:text-white text-lg px-6 py-3 rounded-md hover:bg-blue-300 dark:hover:bg-blue-600 transition duration-200 font-semibold min-w-[120px] text-center"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="bg-blue-200 dark:bg-blue-700 text-blue-900 dark:text-white text-lg px-6 py-3 rounded-md hover:bg-blue-300 dark:hover:bg-blue-600 transition duration-200 font-semibold min-w-[120px] text-center"
              >
                Contact
              </Link>

              {/* Dark mode toggle button */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-400 dark:hover:bg-gray-600 transition duration-200"
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? '🌙' : '☀️'}
              </button>
            </div>
          </nav>
        </header>

        <main className="p-6">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;