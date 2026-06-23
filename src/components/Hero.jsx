function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center">

        <div className="w-40 h-40 rounded-full bg-slate-700 mx-auto mb-6 flex items-center justify-center text-4xl font-bold">
          V
        </div>

        <h1 className="text-6xl font-bold mb-4">
          Hi, I'm Victor
        </h1>

        <h2 className="text-2xl text-sky-400 mb-6">
          WordPress & React Developer
        </h2>

        <p className="max-w-xl mx-auto text-gray-300">
          I build modern websites and web applications
          for businesses, startups and entrepreneurs.
        </p>

        <div className="mt-8 flex gap-4 justify-center flex-wrap">
          <a
            href="#projects"
            className="bg-sky-500 px-6 py-3 rounded-lg"
          >
            View Projects
          </a>

          <a
            href="https://github.com/oshinvictorayomide"
            target="_blank"
            rel="noreferrer"
            className="border border-sky-500 px-6 py-3 rounded-lg"
          >
            GitHub
          </a>
        </div>

      </div>
    </section>
  );
}

export default Hero;