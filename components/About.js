export default function About() {
  return (
    <section className="about" id="about">

      <div className="about-container">

        <div className="about-content">

          <p className="about-subtitle">ABOUT OUR GYM</p>

          <h2>
            We believe in doing the <span>right thing</span>
          </h2>

          <p className="about-description">
            Fitness is not just about exercise. It's about
            building a healthy lifestyle and becoming the
            best version of yourself.
          </p>

          <div className="about-features">

            <div className="about-feature">
              <span>🏋️</span>
              <h3>Strength</h3>
              <p>Build your body and improve your strength.</p>
            </div>

            <div className="about-feature">
              <span>💪</span>
              <h3>Fitness</h3>
              <p>Improve your fitness with expert guidance.</p>
            </div>

          </div>

          <a href="#services" className="about-button">
            Learn More →
          </a>

        </div>

        <div className="about-image">

          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800"
            alt="Modern gym interior"
          />

        </div>

      </div>

    </section>
  );
}