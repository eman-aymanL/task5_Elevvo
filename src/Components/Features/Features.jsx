import { AcademicCapIcon, UserGroupIcon, CheckBadgeIcon, BookOpenIcon } from "@heroicons/react/24/outline";

export default function Features() {
  const features = [
    {
      name: "24/7 Course Access",
      description: "Learn at your own pace with unlimited access to all courses anytime, anywhere.",
      icon: AcademicCapIcon,
    },
    {
      name: "Expert Instructors",
      description: "Gain knowledge from industry leaders and certified professionals.",
      icon: UserGroupIcon,
    },
    {
      name: "Certified Diplomas",
      description: "Receive official certificates to boost your career opportunities.",
      icon: CheckBadgeIcon,
    },
    {
      name: "Diverse Topics",
      description: "From programming and business to design and languages, we’ve got it all.",
      icon: BookOpenIcon,
    },
  ];

  return (
    <section id="features" className="bg-amber-500 dark:bg-gray-800 py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-amber-500 mb-6">
          Why Choose EduHub?
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-12">
          Our platform is built to give you the best online learning experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="flex flex-col items-center text-center bg-gray-200 dark:bg-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition"
            >
              <feature.icon className="h-12 w-12 text-amber-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {feature.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
