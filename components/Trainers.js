const trainers = [
  {
    name: "James Wilson",
    role: "Fitness Trainer",
    image:
      "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=500",
  },
  {
    name: "Sophia Martin",
    role: "Yoga Instructor",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500",
  },
  {
  name: "David Miller",
  role: "Bodybuilding Coach",
  image:
    "https://thedevmanjit.github.io/ironforge-gym/images/trainer1.png",
},
  {
    name: "Emma Johnson",
    role: "Fitness Coach",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500",
  },
];

export default function Trainers() {
  return (
    <section className="trainers" id="trainers">
      <div className="section-heading">
        <p>MEET OUR TEAM</p>
        <h2>Our Expert Trainers</h2>
        <span>
          Learn from experienced trainers who support your fitness journey.
        </span>
      </div>

      <div className="trainers-grid">
        {trainers.map((trainer, index) => (
          <div className="trainer-card" key={index}>
            <div className="trainer-image">
              <img src={trainer.image} alt={trainer.name} />
            </div>

            <h3>{trainer.name}</h3>
            <p>{trainer.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}