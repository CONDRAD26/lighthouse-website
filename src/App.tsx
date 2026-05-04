// src/App.tsx – now NO Router here
import 'bootstrap/dist/css/bootstrap.min.css';

import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Contact from './pages/Contact';

import { Routes, Route } from 'react-router-dom';  // still need these

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="*" element={
            <div className="container py-5 text-center">
              <h1 className="display-1 fw-bold text-danger">404</h1>
              <p className="lead">Page not found</p>
              <a href="/" className="btn btn-primary mt-3">Back to Home</a>
            </div>
          } />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;