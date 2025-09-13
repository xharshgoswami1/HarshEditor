import React, { useState } from 'react'
import './App.css'
import { FaWhatsapp } from 'react-icons/fa'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
      <header className="header">
        <div className="logo">
          <h1>Video Editor</h1>
          <p className="subtitle">Harsh Goswami</p>
        </div>

        <nav className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#journey">Journey</a></li>
            <li><a href="#works">Works</a></li>
            <li><a href="#pillars">Pillars</a></li>
            <li><a href="#qa" className="qa-button">QA</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section id="hero" className="hero-section">
          <div className="hero-content">
            <h1>I cut the <span className="highlight">ads.</span></h1>
            <h1>You cut the <span className="highlight">CPA.</span></h1>
            <p className="hero-description">
              Blending art & marketing to help DTC brands scale
              with performance-driven video ads.
            </p>

            <div className="metrics">
              <div className="metric-item">
                <span className="metric-value">20+</span>
                <span className="metric-label">Projects</span>
              </div>
              <div className="metric-item">
                <span className="metric-value">5M+</span>
                <span className="metric-label">Views</span>
              </div>

            </div>


          </div>
        </section>

        <section id="services" className="services-section">
          <div className="services-content">
            <h2>Services</h2>
            <div className="services-grid">
              <div className="service-card">
                <h3>Video Ads</h3>
                <p>Performance-driven content that converts</p>
              </div>

              <div className="service-card">
                <h3>Creative</h3>
                <p>Strategic visual storytelling</p>
              </div>

              <div className="service-card">
                <h3>Technical</h3>
                <p>Professional post-production</p>
              </div>
            </div>
          </div>
        </section>
        <section id="works" className="works-section">
          <div className="video-grid">
            <div className="video-container">
              <iframe
                src="https://player.vimeo.com/video/1118389483"
                frameBorder="0"
                allow="autoplay; fullscreen"
                allowFullScreen
              ></iframe>
            </div>
            <div className="video-container">
              <iframe
                src="https://player.vimeo.com/video/1118389323"
                frameBorder="0"
                allow="autoplay; fullscreen"
                allowFullScreen
              ></iframe>
            </div>
            <div className="video-container">
              <iframe
                src="https://player.vimeo.com/video/1118389343"
                frameBorder="0"
                allow="autoplay; fullscreen"
                allowFullScreen
              ></iframe>
            </div>
            <div className="video-container">
              <iframe
                src="https://player.vimeo.com/video/1118388982"
                frameBorder="0"
                allow="autoplay; fullscreen"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </section>
        <section id="contact" className="contact-section">
          <div className="contact-content">
            <h2>Ready to Transform Your Video?</h2>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <a href="mailto:xharshgoswami@gmail.com">xharshgoswami@gmail.com</a>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📱</span>
                <a href="tel:+918053231920">+91 805 323 1920</a>
              </div>
              <div className="contact-item">
                <span className="contact-icon">⏱️</span>
                <span>24-48 Hour Response Time</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">🌍</span>
                <span>Available for Remote Work Worldwide</span>
              </div>
              <div className="contact-item whatsapp-link">
                <span className="contact-icon">
                  <FaWhatsapp size={24} />
                </span>
                <a
                  href="https://wa.me/918053231920?text=Hi,%20I'm%20interested%20in%20your%20video%20editing%20services"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

export default App
