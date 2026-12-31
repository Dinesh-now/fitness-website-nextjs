const blogs = [
  {
    title: "5 Tips to Stay Fit and Healthy",
    category: "FITNESS",
    date: "December 10, 2026",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500",
  },
  {
    title: "The Importance of a Healthy Diet",
    category: "NUTRITION",
    date: "December 15, 2026",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500",
  },
  {
    title: "How to Build a Consistent Workout Routine",
    category: "WORKOUT",
    date: "December 20, 2026",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500",
  },
];

export default function Blog() {
  return (
    <section className="blog" id="blog">
      <div className="section-heading">
        <p>OUR LATEST NEWS</p>
        <h2>Latest Blog & Articles</h2>
        <span>Explore useful fitness tips and healthy lifestyle advice.</span>
      </div>

      <div className="blog-grid">
        {blogs.map((blog, index) => (
          <article className="blog-card" key={index}>
            <div className="blog-image">
              <img src={blog.image} alt={blog.title} />
            </div>

            <div className="blog-content">
              <div className="blog-meta">
                <span>{blog.category}</span>
                <span>{blog.date}</span>
              </div>

              <h3>{blog.title}</h3>

              <a href="#contact">Read More →</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}