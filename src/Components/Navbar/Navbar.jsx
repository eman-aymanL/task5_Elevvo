import { Link } from "react-scroll";
import { SunIcon, MoonIcon } from "@heroicons/react/24/solid";

export default function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-8 bg-black dark:bg-gray-900 shadow">
      <h1 className="text-2xl font-bold text-amber-500">
        EduHub
      </h1>

      <ul className="hidden md:flex space-x-6 text-white dark:text-gray-300">
        <li>
          <Link
            to="home"
            smooth={true}
            duration={600}
            className="cursor-pointer hover:text-amber-500 dark:hover:text-blue-500"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="features"
            smooth={true}
            duration={600}
            className="cursor-pointer hover:text-amber-500 dark:hover:text-blue-500"
          >
            Features
          </Link>
        </li>
        <li>
          <Link
            to="testimonials"
            smooth={true}
            duration={600}
            className="cursor-pointer hover:text-amber-500 dark:hover:text-blue-500"
          >
            Testimonials
          </Link>
        </li>
        <li>
          <Link
            to="pricing"
            smooth={true}
            duration={600}
            className="cursor-pointer hover:text-amber-500 dark:hover:text-blue-500"
          >
            Pricing
          </Link>
        </li>
      </ul>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="p-2 rounded-full bg-gray-200 dark:bg-gray-700"
      >
        {darkMode ? (
          <SunIcon className="h-6 w-6 text-yellow-400" />
        ) : (
          <MoonIcon className="h-6 w-6 text-gray-800" />
        )}
      </button>
    </nav>
  );
}
