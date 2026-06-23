function Contact() {
  return (
    <section
      id="contact"
      className="max-w-4xl mx-auto py-24 px-6"
    >
      <h2 className="text-4xl font-bold text-center mb-12">
        Contact Me
      </h2>

      <form className="space-y-6">

        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-4 rounded-lg bg-slate-800 outline-none"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-4 rounded-lg bg-slate-800 outline-none"
        />

        <textarea
          rows="6"
          placeholder="Your Message"
          className="w-full p-4 rounded-lg bg-slate-800 outline-none"
        ></textarea>

        <button
          type="submit"
          className="bg-sky-500 px-6 py-3 rounded-lg"
        >
          Send Message
        </button>

      </form>
    </section>
  );
}

export default Contact;