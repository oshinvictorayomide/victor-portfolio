function Projects() {
  const projects = [
    {
      title: "Restaurant Website",
      tech: "WordPress",
      description:
        "Modern restaurant website with menu, reservations, and contact form.",
    },
    {
      title: "Real Estate Website",
      tech: "WordPress",
      description:
        "Property listing website with responsive design and search features.",
    },
    {
      title: "SaaS Landing Page",
      tech: "React.js",
      description:
        "High-converting landing page built with React and Tailwind CSS.",
    },
  ];

  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto py-24 px-6"
    >
      <h2 className="text-4xl font-bold text-center mb-12">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-slate-800 p-8 rounded-xl hover:scale-105 transition duration-300"
          >
            <h3 className="text-2xl font-bold mb-4">
              {project.title}
            </h3>

            <p className="text-sky-400">
              {project.tech}
            </p>

            <p className="text-gray-300 mt-4">
              {project.description}
            </p>

            <button className="mt-6 bg-sky-500 px-4 py-2 rounded">
              Live Demo
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;