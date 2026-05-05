function Home() {
  return (
    <div>

      {/* HERO */}
      <div className="hero">
        <div className="hero-content">
          <h1>Grow Your Business 🚀</h1>
          <p>We build modern websites</p>
          <button>Get Started</button>
        </div>
      </div>

      {/* SERVICES */}
      <div className="section">
        <h2>Our Services</h2>

        <div className="cards">
          <div className="card">Web Development</div>
          <div className="card">UI Design</div>
          <div className="card">SEO</div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="section">
        <h2>Why Choose Us</h2>

        <div className="cards">
          <div className="card">Fast</div>
          <div className="card">Responsive</div>
          <div className="card">Modern</div>
        </div>
      </div>

      {/* CTA */}
      <div className="section">
        <h2>Ready to start?</h2>
        <button>Contact Us</button>
      </div>

    </div>
  );
}

export default Home;