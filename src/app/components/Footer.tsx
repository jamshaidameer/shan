export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 mt-12">
      <div className="max-w-6xl mx-auto text-center text-sm">
        © {new Date().getFullYear()} Jamshaid Ameer. Built with Next.js & TailwindCSS
      </div>
    </footer>
  );
}
