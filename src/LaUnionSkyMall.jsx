import React, { useState, useEffect } from 'react';
import './LaUnionSky.css';

const LaUnionSkyMall = () => {
  const [showPropertyForm, setShowPropertyForm] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyType: 'commercial',
    message: ''
  });

  // Sample tenant data with Unsplash images
  const tenants = [
    { id: 1, name: "Jollibee", category: "Food & Beverage", floor: "Ground", image: "https://images.unsplash.com/photo-1592417817098-72f2219f6a0a?w=200&h=200&fit=crop", since: "2020" },
    { id: 2, name: "SM Appliance", category: "Retail", floor: "2nd", image: "https://images.unsplash.com/photo-1604719311686-9c1f8f0e4a3b?w=200&h=200&fit=crop", since: "2021" },
    { id: 3, name: "Watsons", category: "Health & Beauty", floor: "Ground", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&h=200&fit=crop", since: "2020" },
    { id: 4, name: "Miniso", category: "Lifestyle", floor: "2nd", image: "https://images.unsplash.com/photo-1607083206866-6c5c6d9f9d7e?w=200&h=200&fit=crop", since: "2022" },
    { id: 5, name: "BDO", category: "Financial", floor: "3rd", image: "https://images.unsplash.com/photo-1579621970588-a35d0e7f8b3f?w=200&h=200&fit=crop", since: "2021" },
  ];

  // Commercial spaces data with Unsplash images
  const commercialSpaces = [
    {
      id: 1,
      title: "Ground Floor Premium Retail",
      description: "High-foot traffic location perfect for flagship stores",
      size: "150 - 300 sqm",
      status: "available",
      image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=400&h=300&fit=crop",
      features: ["Street frontage", "24/7 access", "Parking nearby", "Display windows"]
    },
    {
      id: 2,
      title: "Second Floor Food Court",
      description: "Ideal for restaurants and food businesses",
      size: "80 - 200 sqm",
      status: "limited",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop",
      features: ["Kitchen setup", "Common seating", "Ventilation", "Utility connections"]
    },
    {
      id: 3,
      title: "Third Floor Office Space",
      description: "Modern offices with natural lighting",
      size: "100 - 500 sqm",
      status: "available",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=300&fit=crop",
      features: ["Elevator access", "AC units", "Meeting rooms", "High-speed internet"]
    },
  ];

  // News data with Unsplash images
  const newsData = [
    {
      id: 1,
      title: "15 New International Brands to Open at Sky Mall",
      date: "March 5, 2026",
      category: "Expansion",
      image: "https://images.unsplash.com/photo-1607083206866-5c6c5d6c5c5c?w=600&h=400&fit=crop",
      excerpt: "Major international retailers choose La Union Sky Mall for their North Luzon debut..."
    },
    {
      id: 2,
      title: "Sky Mall Completes Phase 3 Expansion",
      date: "February 28, 2026",
      category: "Development",
      image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=600&h=400&fit=crop",
      excerpt: "50 new commercial spaces now available across three new floors..."
    },
    {
      id: 3,
      title: "Record-Breaking 95% Occupancy Achieved",
      date: "February 20, 2026",
      category: "Achievement",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      excerpt: "Sky Mall becomes the most sought-after retail destination in Northern Luzon..."
    }
  ];

  // Gallery images
  const galleryImages = [
    { id: 1, url: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=600&h=400&fit=crop", title: "Main Atrium", category: "Mall" },
    { id: 2, url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop", category: "Dining" },
    { id: 3, url: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&h=400&fit=crop", category: "Office" },
    { id: 4, url: "https://images.unsplash.com/photo-1582614548372-5e6b06d6f5c4?w=600&h=400&fit=crop", category: "Events" },
    { id: 5, url: "https://images.unsplash.com/photo-1604719311686-9c1f8f0e4a3b?w=600&h=400&fit=crop", category: "Retail" },
    { id: 6, url: "https://images.unsplash.com/photo-1578911373434-0cb395d2cbfb?w=600&h=400&fit=crop", category: "Entertainment" }
  ];

  // Hero slides data
  const heroSlides = [
    {
      image: "./images/1.jpg",
      subtitle: "PREMIER DESTINATION IN NORTHERN LUZON",
      title: "Where Business",
      highlight: "Thrives",
      description: "Prime commercial spaces in the heart of La Union",
      buttonText: "LEASE NOW",
      buttonSecondary: "EXPLORE SPACES",
      link: "#commercial"
    },
    {
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&h=900&fit=crop",
      subtitle: "WORLD-CLASS DINING EXPERIENCE",
      title: "Savor Success",
      highlight: "Every Day",
      description: "Premium food and beverage locations with high foot traffic",
      buttonText: "LEASE NOW",
      buttonSecondary: "VIEW SPACES",
      link: "#commercial"
    },
    {
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1600&h=900&fit=crop",
      subtitle: "MODERN OFFICE SOLUTIONS",
      title: "Elevate Your",
      highlight: "Business",
      description: "Contemporary office spaces designed for productivity",
      buttonText: "LEASE NOW",
      buttonSecondary: "EXPLORE OFFICES",
      link: "#commercial"
    },
    {
      image: "https://images.unsplash.com/photo-1582614548372-5e6b06d6f5c4?w=1600&h=900&fit=crop",
      subtitle: "UNIQUE EVENT VENUES",
      title: "Create Memorable",
      highlight: "Moments",
      description: "Rooftop garden venues with panoramic city views",
      buttonText: "INQUIRE NOW",
      buttonSecondary: "VIEW VENUES",
      link: "#commercial"
    }
  ];

  // Slider functions
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Auto-play functionality
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1500);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccessMessage(true);
    setTimeout(() => {
      setShowSuccessMessage(false);
      setShowPropertyForm(false);
    }, 3000);
    setFormData({
      name: '',
      email: '',
      phone: '',
      propertyType: 'commercial',
      message: ''
    });
  };

  const filteredSpaces = activeCategory === 'all' 
    ? commercialSpaces 
    : commercialSpaces.filter(space => space.status === activeCategory);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <p>La Union Sky Mall</p>
        <p className="loading-subtitle">Where Business Meets Opportunity</p>
      </div>
    );
  }

  return (
    <div className="sky-mall-container">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <h1>LA UNION <span>SKY MALL</span></h1>
          </div>
          <ul className="nav-menu">
            <li><a href="#home" className="active">HOME</a></li>
            <li><a href="#about">ABOUT</a></li>
            <li><a href="#commercial">SPACES</a></li>
            <li><a href="#tenants">TENANTS</a></li>
            <li><a href="#gallery">GALLERY</a></li>
            <li><a href="#news">NEWS</a></li>
            <li><a href="#contact">CONTACT</a></li>
          </ul>
          <button className="inquire-nav-btn" onClick={() => setShowPropertyForm(true)}>
            INQUIRE NOW
          </button>
        </div>
      </nav>

      {/* Hero Section with Animated Slider */}
      <section id="home" className="hero">
        <div className="hero-slider">
       <button className="slider-control-arrow prev" onClick={prevSlide} aria-label="Previous slide">
  ‹
</button>
<button className="slider-control-arrow next" onClick={nextSlide} aria-label="Next slide">
  ›
</button>
          
        

          {/* Slides Container */}
          <div 
            className="slider-container" 
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {heroSlides.map((slide, index) => (
              <div key={index} className="slide">
                <img src={slide.image} alt={slide.title} className="slide-image" />
                <div className="slide-overlay"></div>
                <div className="hero-content">
                  <span className="hero-subtitle">{slide.subtitle}</span>
                  <h1>
                    {slide.title}{' '}
                    <span className="highlight">{slide.highlight}</span>
                  </h1>
                  <p>{slide.description}</p>
                  <div className="hero-buttons">
                    <button 
                      className="btn-primary" 
                      onClick={() => setShowPropertyForm(true)}
                    >
                      {slide.buttonText}
                    </button>
                    <a href={slide.link} className="btn-secondary">
                      {slide.buttonSecondary}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stats-container">
          <div className="stat-item">
            <span className="stat-number">150+</span>
            <span className="stat-label">Tenants</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">95%</span>
            <span className="stat-label">Occupancy</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">50K+</span>
            <span className="stat-label">Daily Visitors</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">2015</span>
            <span className="stat-label">Established</span>
          </div>
        </div>
      </section>

      {/* Commercial Spaces */}
      <section id="commercial" className="commercial">
        <div className="container">
          <div className="section-header">
            <h2>Commercial Spaces</h2>
            <p>Choose from our premium retail and office spaces</p>
          </div>

          <div className="space-filters">
            <button 
              className={`filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              All Spaces
            </button>
            <button 
              className={`filter-btn ${activeCategory === 'available' ? 'active' : ''}`}
              onClick={() => setActiveCategory('available')}
            >
              Available
            </button>
            <button 
              className={`filter-btn ${activeCategory === 'limited' ? 'active' : ''}`}
              onClick={() => setActiveCategory('limited')}
            >
              Limited
            </button>
            <button 
              className={`filter-btn ${activeCategory === 'coming-soon' ? 'active' : ''}`}
              onClick={() => setActiveCategory('coming-soon')}
            >
              Coming Soon
            </button>
          </div>

          <div className="spaces-grid">
            {filteredSpaces.map(space => (
              <div key={space.id} className="space-card">
                <div className="space-image">
                  <img src={space.image} alt={space.title} />
                  <span className={`status-badge ${space.status}`}>
                    {space.status.replace('-', ' ')}
                  </span>
                </div>
                <div className="space-details">
                  <h3>{space.title}</h3>
                  <p className="space-description">{space.description}</p>
                  <p className="space-size">{space.size}</p>
                  <ul className="space-features">
                    {space.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                  <button className="inquire-space-btn" onClick={() => setShowPropertyForm(true)}>
                    Inquire Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tenants Section */}
      <section id="tenants" className="tenants">
        <div className="container">
          <div className="section-header">
            <h2>Our Tenants</h2>
            <p>Discover the brands that call Sky Mall home</p>
          </div>
          <div className="tenants-grid">
            {tenants.map(tenant => (
              <div key={tenant.id} className="tenant-card">
                <div className="tenant-image">
                  <img src={tenant.image} alt={tenant.name} />
                </div>
                <h4>{tenant.name}</h4>
                <p>{tenant.category}</p>
                <span className="tenant-floor">Floor {tenant.floor}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="gallery">
        <div className="container">
          <div className="section-header">
            <h2>Gallery</h2>
            <p>Experience the Sky Mall difference</p>
          </div>
          <div className="gallery-grid">
            {galleryImages.map(image => (
              <div key={image.id} className="gallery-item">
                <img src={image.url} alt={image.category} />
                <div className="gallery-overlay">
                  <span>{image.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="news" className="news">
        <div className="container">
          <div className="section-header">
            <h2>Latest News</h2>
            <p>Stay updated with Sky Mall developments</p>
          </div>
          <div className="news-grid">
            {newsData.map(news => (
              <div key={news.id} className="news-card">
                <img src={news.image} alt={news.title} />
                <div className="news-content">
                  <span className="news-category">{news.category}</span>
                  <h3>{news.title}</h3>
                  <p>{news.excerpt}</p>
                  <div className="news-footer">
                    <span className="news-date">{news.date}</span>
                    <a href="#" className="read-more">Read More →</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="contact-wrapper">
            <div className="contact-info">
              <h2>Get in Touch</h2>
              <p>Ready to start your business journey with us?</p>
              <div className="info-item">
                <span className="info-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </span>
                <div>
                  <h4>Address</h4>
                  <p>Quezon Avenue, San Fernando City<br />La Union 2500</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">
                  <i className="fas fa-phone-alt"></i>
                </span>
                <div>
                  <h4>Phone</h4>
                  <p>(072) 123-4567<br />(072) 123-4568</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">
                  <i className="fas fa-envelope"></i>
                </span>
                <div>
                  <h4>Email</h4>
                  <p>leasing@launionskymall.com<br />info@launionskymall.com</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">
                  <i className="fas fa-clock"></i>
                </span>
                <div>
                  <h4>Business Hours</h4>
                  <p>Monday - Sunday: 10:00 AM - 9:00 PM</p>
                </div>
              </div>
            </div>
            <div className="contact-form">
              <h3>Send us a message</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <select
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleInputChange}
                  >
                    <option value="commercial">Commercial Space</option>
                    <option value="retail">Retail Space</option>
                    <option value="office">Office Space</option>
                    <option value="food">Food & Beverage</option>
                  </select>
                </div>
                <div className="form-group">
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                  ></textarea>
                </div>
                <button type="submit" className="submit-btn">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>LA UNION <span>SKY MALL</span></h3>
              <p>Your premier shopping and business destination in Northern Luzon.</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#about">About Us</a></li>
                <li><a href="#commercial">Commercial Spaces</a></li>
                <li><a href="#tenants">Tenants</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Legal</h4>
              <ul>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Use</a></li>
                <li><a href="#">Consumer Advisory</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a href="#" className="social-link" aria-label="Facebook">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="social-link" aria-label="Instagram">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" className="social-link" aria-label="Twitter">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="social-link" aria-label="LinkedIn">
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 La Union Sky Mall Corporation. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Inquiry Modal */}
      {showPropertyForm && (
        <div className="modal-overlay" onClick={() => setShowPropertyForm(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowPropertyForm(false)}>
              <i className="fas fa-times"></i>
            </button>
            <h3>
              <i className="fas fa-building"></i>
              Inquire About Commercial Space
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <div className="input-icon">
                  <i className="fas fa-user"></i>
                  <input 
                    type="text" 
                    name="name"
                    placeholder="Full Name" 
                    value={formData.name}
                    onChange={handleInputChange}
                    required 
                  />
                </div>
              </div>
              <div className="form-group">
                <div className="input-icon">
                  <i className="fas fa-envelope"></i>
                  <input 
                    type="email" 
                    name="email"
                    placeholder="Email Address" 
                    value={formData.email}
                    onChange={handleInputChange}
                    required 
                  />
                </div>
              </div>
              <div className="form-group">
                <div className="input-icon">
                  <i className="fas fa-phone-alt"></i>
                  <input 
                    type="tel" 
                    name="phone"
                    placeholder="Phone Number" 
                    value={formData.phone}
                    onChange={handleInputChange}
                    required 
                  />
                </div>
              </div>
              <div className="form-group">
                <div className="input-icon">
                  <i className="fas fa-store"></i>
                  <select 
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleInputChange}
                  >
                    <option value="">Select Space Type</option>
                    <option value="commercial">Commercial Space</option>
                    <option value="retail">Retail Space</option>
                    <option value="office">Office Space</option>
                    <option value="food">Food & Beverage</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <div className="input-icon">
                  <i className="fas fa-comment"></i>
                  <textarea 
                    name="message"
                    placeholder="Tell us about your requirements" 
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                  ></textarea>
                </div>
              </div>
              <button type="submit" className="submit-btn">
                <i className="fas fa-paper-plane"></i>
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Success Message */}
      {showSuccessMessage && (
        <div className="success-message">
          <i className="fas fa-check-circle"></i>
          <p>Thank you for your interest! We'll contact you within 24 hours.</p>
        </div>
      )}
    </div>
  );
};

export default LaUnionSkyMall;