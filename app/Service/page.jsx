export default function Services() {
  const services = [
    {
      title: "💻 Web Development",
      description: "Fast, responsive, modern websites for all devices.",
    },
    {
      title: "📱 App Design",
      description: "User-friendly mobile app interfaces that delight users.",
    },
    {
      title: "🚀 SEO Optimization",
      description: "Boost your website visibility and reach the right audience.",
    },
  ];

  return (
    <div className="page">
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Our Services
      </h1>
      <p style={{ textAlign: "center", marginBottom: "40px", color: "#555" }}>
        We offer a range of services designed to help your business grow.
      </p>

      <div
        className="service-grid"
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        {services.map((service, i) => (
          <div
            key={i}
            className="service-card"
            style={{
              background: "#fdf6f0",
              padding: "20px",
              borderRadius: "15px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              width: "250px",
              textAlign: "center",
              transition: "transform 0.3s, box-shadow 0.3s",
            }}
          >
            <h3 style={{ marginBottom: "10px" }}>{service.title}</h3>
            <p style={{ color: "#666" }}>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
