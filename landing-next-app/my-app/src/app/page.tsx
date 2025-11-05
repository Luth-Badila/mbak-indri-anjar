"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const fadeElements = document.querySelectorAll(".fade-section");

    const observer = new IntersectionObserver(
      (entries, observerRef) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observerRef.unobserve(entry.target); // hanya satu kali animasi
          }
        });
      },
      { threshold: 0.3 }
    );

    fadeElements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            MyBrand
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#about">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#services">
                  Services
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="vh-100 d-flex align-items-center bg-primary text-white fade-section">
        <div className="container text-center">
          <h1 className="display-4 fw-bold">Welcome to My Landing Page</h1>
          <p className="lead">Crafted with Next.js, Bootstrap, and TypeScript</p>
          <a href="#about" className="btn btn-light btn-lg mt-3">
            Learn More
          </a>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="py-5 fade-section">
        <div className="container text-center">
          <h2 className="mb-4 fw-bold">About Us</h2>
          <p className="lead">We create stunning and fast web applications with modern technology.</p>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-5 bg-light fade-section">
        <div className="container text-center">
          <h2 className="mb-5 fw-bold">Our Services</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card p-4 h-100 shadow-sm">
                <h5 className="fw-bold">Web Development</h5>
                <p>We build responsive and modern web apps for your business.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card p-4 h-100 shadow-sm">
                <h5 className="fw-bold">UI/UX Design</h5>
                <p>We design beautiful and intuitive user interfaces.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card p-4 h-100 shadow-sm">
                <h5 className="fw-bold">SEO Optimization</h5>
                <p>Boost your visibility with our SEO optimization service.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-5 fade-section">
        <div className="container text-center">
          <h2 className="mb-4 fw-bold">Get In Touch</h2>
          <p className="lead">We’d love to hear from you!</p>
          <a href="mailto:info@example.com" className="btn btn-primary btn-lg">
            Contact Us
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3">
        <p className="mb-0">&copy; 2025 MyBrand. All rights reserved.</p>
      </footer>
    </>
  );
}
