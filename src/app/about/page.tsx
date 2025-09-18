export default function About() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
      {/* Image */}
      <img
        src="/about.jpg"
        alt="About Jamshaid"
        className="rounded-xl shadow-lg object-cover"
      />

      {/* Text */}
      <div className="space-y-6">
        <h1 className="text-4xl font-bold text-indigo-600">About Me</h1>
        <p className="text-gray-700 leading-relaxed">
          I’m Jamshaid, a creative full-stack developer passionate about
          building modern and scalable web applications. I love combining
          design with clean code to deliver smooth user experiences.
        </p>
        <ul className="space-y-2 text-gray-600">
          <li>💻 Expert in React, Next.js & Tailwind</li>
          <li>⚙️ Backend with Node.js & MongoDB</li>
          <li>🚀 Deployment on Vercel & Cloud</li>
        </ul>
      </div>
    </section>
  );
}
