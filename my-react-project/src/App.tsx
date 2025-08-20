import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import ContactPage from './components/pages/ContactPage/ContactPage';
import AboutPage from './components/pages/AboutPage/AboutPage';
import HomePage from './components/pages/HomePage/HomePage';

import myLogo from './assets/innolinx.jpg';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-yellow-100 shadow-md">
          <nav className="flex items-center justify-between px-8 py-6">
            {/* Logo on the left */}
            <div className="flex-shrink-0">
              <img className="w-60" src={myLogo} alt="My Logo" />
            </div>

            {/* Navigation buttons */}
            <div className="flex gap-6">
              <Link
                to="/"
                className="bg-blue-200 text-blue-900 text-lg px-6 py-3 rounded-md hover:bg-blue-300 transition duration-200 font-semibold min-w-[120px] text-center"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="bg-blue-200 text-blue-900 text-lg px-6 py-3 rounded-md hover:bg-blue-300 transition duration-200 font-semibold min-w-[120px] text-center"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="bg-blue-200 text-blue-900 text-lg px-6 py-3 rounded-md hover:bg-blue-300 transition duration-200 font-semibold min-w-[120px] text-center"
              >
                Contact
              </Link>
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