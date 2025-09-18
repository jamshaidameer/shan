const services = [
  {
    title: "Web Development",
    desc: "Modern, scalable and responsive websites",
    icon: "💻",
  },
  {
    title: "UI/UX Design",
    desc: "Clean, user-friendly and engaging interfaces",
    icon: "🎨",
  },
  {
    title: "Next.js Apps",
    desc: "High-performance apps with SSR & SSG",
    icon: "⚡",
  },
];

export default function Service() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold text-center text-indigo-600 mb-12">
        My Services
      </h1>
      <div className="grid md:grid-cols-3 gap-8">
        {services.map((s) => (
          <div
            key={s.title}
            className="bg-white p-8 rounded-xl shadow-lg text-center border hover:shadow-2xl hover:-translate-y-2 transition"
          >
            <div className="text-5xl mb-4">{s.icon}</div>
            <h2 className="text-xl font-semibold text-gray-800">{s.title}</h2>
            <p className="text-gray-600 mt-2">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
