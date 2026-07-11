import React from 'react';
import styles from '../styles/index.module.css';

export default function Home() {
  const services = [
    {
      name: 'Textplus',
      description: 'Premium verified Textplus accounts',
      price: '$15-$50',
      icon: '💬',
    },
    {
      name: 'Google Voice',
      description: 'Authentic Google Voice numbers',
      price: '$20-$60',
      icon: '📱',
    },
    {
      name: 'Facebook',
      description: 'Aged verified Facebook accounts',
      price: '$25-$75',
      icon: '👥',
    },
    {
      name: 'WhatsApp',
      description: 'Ready-to-use WhatsApp accounts',
      price: '$10-$40',
      icon: '💭',
    },
  ];

  return (
    <div className={styles.container}>
      {/* Navigation */}
      <nav className={styles.navbar}>
        <div className={styles.navContent}>
          <h1 className={styles.logo}>BadDestPage</h1>
          <ul className={styles.navLinks}>
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className={styles.hero}>
        <div className={styles.heroContent}>
          <h2 className={styles.heroTitle}>Premium Social Media Accounts</h2>
          <p className={styles.heroSubtitle}>
            Get verified and authenticated accounts for all your social media needs
          </p>
          <button className={styles.ctaButton}>Get Started Now</button>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={styles.services}>
        <h2 className={styles.sectionTitle}>Our Services</h2>
        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <div key={index} className={styles.serviceCard}>
              <div className={styles.icon}>{service.icon}</div>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <p className={styles.price}>{service.price}</p>
              <button className={styles.buyButton}>Buy Now</button>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="about" className={styles.features}>
        <h2 className={styles.sectionTitle}>Why Choose Us?</h2>
        <div className={styles.featuresList}>
          <div className={styles.feature}>
            <h3>✅ Verified Accounts</h3>
            <p>All accounts are 100% verified and authentic</p>
          </div>
          <div className={styles.feature}>
            <h3>🔒 Secure Transactions</h3>
            <p>Safe and encrypted payment processing</p>
          </div>
          <div className={styles.feature}>
            <h3>⚡ Instant Delivery</h3>
            <p>Get your accounts immediately after purchase</p>
          </div>
          <div className={styles.feature}>
            <h3>💰 Best Prices</h3>
            <p>Competitive pricing for all services</p>
          </div>
          <div className={styles.feature}>
            <h3>🛡️ Guarantee</h3>
            <p>30-day money-back guarantee on all purchases</p>
          </div>
          <div className={styles.feature}>
            <h3>24/7 Support</h3>
            <p>Round-the-clock customer support available</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={styles.contact}>
        <h2 className={styles.sectionTitle}>Get in Touch</h2>
        <div className={styles.contactContent}>
          <form className={styles.contactForm}>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows={5} required></textarea>
            <button type="submit" className={styles.submitButton}>Send Message</button>
          </form>
          <div className={styles.contactInfo}>
            <h3>Contact Information</h3>
            <p>📧 Email: support@baddestpage.com</p>
            <p>📞 Phone: +1 (555) 123-4567</p>
            <p>💬 WhatsApp: +1 (555) 123-4567</p>
            <p>🌐 Website: www.baddestpage.com</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>&copy; 2024 BadDestPage. All rights reserved.</p>
        <div className={styles.footerLinks}>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#faq">FAQ</a>
        </div>
      </footer>
    </div>
  );
}