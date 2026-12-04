
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Register from "./Register";
import "./App.css";

function Home() {
  return (
    <div className="app">

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2 className="logo">FoodSave</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <Link to="/register" className="login-btn">
            Register
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Save Food,
            <span> Share Hope.</span>
          </h1>

          <p>
            Don't waste food when someone is hungry.
            Join FoodSave and help connect surplus food
            with people who need it.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="donate-btn">
              Donate Food
            </Link>

            <Link to="/register" className="find-btn">
              Find Food
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800"
            alt="Fresh healthy food"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <h2>About FoodSave</h2>
        <p>
          FoodSave connects food donors with NGOs
          and people in need to reduce food waste.
        </p>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <h2>Join Us in Reducing Food Waste</h2>
        <p>Every meal shared makes a difference.</p>
      </section>

      <footer>
        <p>© 2026 FoodSave. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
