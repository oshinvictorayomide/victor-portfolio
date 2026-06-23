function Skills() {
  const skills = [
    "React.js",
    "JavaScript",
    "WordPress",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Git",
    "GitHub",
  ];

  return (
    <section className="max-w-6xl mx-auto py-24 px-6">
      <h2 className="text-4xl font-bold text-center mb-12">
        Skills
      </h2>

      <div className="flex flex-wrap gap-4 justify-center">
        {skills.map((skill) => (
          <span
            key={skill}
            className="bg-slate-800 px-5 py-3 rounded-lg"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Skills;