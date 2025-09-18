import Link from "next/link";

export default function Home() {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-center min-h-screen max-w-6xl mx-auto px-6 gap-12">
      {/* Text Content */}
      <div className="text-center md:text-left space-y-6">
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
          Hi, I’m{" "}
          <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
            Jamshaid
          </span>
        </h1>
        <p className="text-gray-600 max-w-lg mx-auto md:mx-0">
          Full-Stack Developer building modern and responsive applications
          with Next.js 15, TypeScript and Tailwind CSS.
        </p>
        <div className="flex justify-center md:justify-start gap-4">
          <Link
            href="/about"
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
          >
            About Me
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition"
          >
            Contact
          </Link>
        </div>
      </div>

      {/* Profile Image */}
      <div className="relative">
        <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full blur-xl opacity-75"></div>
        <img
          src="/me.jpg"
          alt="Jamshaid Ameer"
          className="relative w-56 h-56 rounded-full shadow-xl object-cover border-4 border-white"
        />
      </div>
    </section>
  );
}
