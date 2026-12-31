const facilities = [
  {
    icon: "🏋️",
    title: "U-Trainer",
    description:
      "Get personalized training sessions with our professional trainers."
  },
  {
    icon: "🥗",
    title: "Nutrition Plan",
    description:
      "Follow a healthy diet plan designed according to your fitness goals."
  },
  {
    icon: "🏃",
    title: "Exclusive Instruments",
    description:
      "Experience modern fitness equipment for effective workouts."
  },
  {
    icon: "🚿",
    title: "Shower Facility",
    description:
      "Enjoy clean and comfortable shower facilities after your workout."
  },
  {
    icon: "🔐",
    title: "Personal Locker",
    description:
      "Keep your personal belongings safe in our secure lockers."
  },
  {
    icon: "👥",
    title: "Fitness Community",
    description:
      "Join our fitness community and achieve your goals together."
  }
];

export default function Facilities() {
  return (
    <section className="facilities" id="facilities">

      <div className="section-heading">
        <p>WHY CHOOSE US</p>
        <h2>Top Facilities</h2>
        <span>
          Discover our comprehensive fitness services designed
          to help you achieve your fitness goals.
        </span>
      </div>

      <div className="facilities-grid">

        {facilities.map((item, index) => (
          <div className="facility-card" key={index}>

            <div className="facility-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.description}</p>

          </div>
        ))}

      </div>

    </section>
  );
}