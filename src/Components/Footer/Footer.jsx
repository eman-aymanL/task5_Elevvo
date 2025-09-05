import { GlobeAltIcon, BriefcaseIcon, CodeBracketIcon } from "@heroicons/react/24/solid";

export default function Footer() {
  return (
    <footer className="bg-black pt-14 dark:bg-gray-900 text-white dark:text-gray-300 py-8 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-2xl font-bold text-amber-500 mb-2">
          EduHub
        </h2>
        <p className="text-sm text-gray-400 dark:text-gray-500 mb-4">
          Learn online, upgrade your skills, and unlock your future with EduHub.
        </p>

        <div className="flex justify-center space-x-6">
          <a href="https://www.linkedin.com/in/eman-aymanl/" target="_blank" rel="noopener noreferrer">
            <BriefcaseIcon className="h-6 w-6 text-gray-400 hover:text-amber-500 transition" />
          </a>
          <a href="https://github.com/eman-aymanL" target="_blank" rel="noopener noreferrer">
            <CodeBracketIcon className="h-6 w-6 text-gray-400 hover:text-amber-500 transition" />
          </a>
          <a href="https://www.facebook.com/emanAymanL/" target="_blank" rel="noopener noreferrer">
            <GlobeAltIcon className="h-6 w-6 text-gray-400 hover:text-amber-500 transition" />
          </a>
        </div>

        <div className="mt-6 text-xs text-gray-500">
          © {new Date().getFullYear()} EduHub. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
