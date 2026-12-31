const services = [
  {
    title: "Personal Training",
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=500",
    color: "#d9f5a8",
  },
  {
    title: "Fitness Training",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500",
    color: "#b9e6f0",
  },
  {
    title: "Group Fitness Classes",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500",
    color: "#dcb9f5",
  },
  {
    title: "Nutrition Coaching",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500",
    color: "#ffbdc5",
  },
];

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="section-heading">
        <h2>Services</h2>
        <p>
          Discover our fitness services designed to help you
          achieve your health and fitness goals.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service, index) => (
          <div
            className="service-card"
            key={index}
            style={{ backgroundColor: service.color }}
          >
            <img src={service.image} alt={service.title} />

            <div className="service-info">
              <h3>{service.title}</h3>

              <a href="#contact" aria-label={`Explore ${service.title}`}>
                →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}