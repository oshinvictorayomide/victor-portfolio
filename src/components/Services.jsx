function Services() {
  const services = [
    {
      title: "WordPress Development",
      description:
        "Business websites, blogs, landing pages, and WooCommerce stores.",
    },
    {
      title: "React Development",
      description:
        "Modern web applications and responsive user interfaces.",
    },
    {
      title: "Website Redesign",
      description:
        "Transform outdated websites into modern, high-converting designs.",
    },
  ];

  return (
    <section
      id="services"
      className="max-w-6xl mx-auto py-24 px-6"
    >
      <h2 className="text-4xl font-bold text-center mb-12">
        Services
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-slate-800 p-8 rounded-xl shadow-lg"
          >
            <h3 className="text-2xl font-bold text-sky-400 mb-4">
              {service.title}
            </h3>

            <p className="text-gray-300">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;