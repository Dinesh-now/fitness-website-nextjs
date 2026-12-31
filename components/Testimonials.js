const testimonials = [
  {
    name: "Michael Anderson",
    role: "Gym Member",
    review:
      "The trainers are very supportive. I have improved my strength and fitness since joining this gym.",
    rating: "★★★★★",
    initial: "M",
  },
  {
    name: "Sarah Williams",
    role: "Gym Member",
    review:
      "A great place to stay healthy and active. The environment is friendly and the facilities are excellent.",
    rating: "★★★★★",
    initial: "S",
  },
  {
    name: "Robert Smith",
    role: "Gym Member",
    review:
      "I really enjoy my fitness journey here. The trainers guide me and motivate me to reach my goals.",
    rating: "★★★★★",
    initial: "R",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="section-heading">
        <p>CLIENT TESTIMONIALS</p>
        <h2>What Our Members Say</h2>
        <span>Real experiences from our fitness community.</span>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <div className="testimonial-rating">{item.rating}</div>

            <p className="testimonial-review">"{item.review}"</p>

            <div className="testimonial-user">
              <div className="testimonial-avatar">{item.initial}</div>

              <div>
                <h3>{item.name}</h3>
                <span>{item.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}