"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Service", path: "/service" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-extrabold text-indigo-600">Jamshaid</h1>
        <div className="flex gap-6">
          {links.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`relative font-medium transition ${
                pathname === link.path
                  ? "text-indigo-600"
                  : "text-gray-700 hover:text-indigo-600"
              }`}
            >
              {link.name}
              {pathname === link.path && (
                <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-indigo-600"></span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
