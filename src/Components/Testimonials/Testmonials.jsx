import woman1 from '../../assets/woman1.jpg'
import man from '../../assets/man.jpg'
import woman2 from '../../assets/woman2.jpg'

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Ahmed",
      role: "Software Engineer",
      image: woman1,
      feedback:
        "EduHub completely changed my career path. The courses are high-quality and the instructors are amazing!",
    },
    {
      name: "Omar Khaled",
      role: "Business Student",
      image: man,
      feedback:
        "The certified diplomas helped me land my internship. I love how flexible the learning experience is.",
    },
    {
      name: "Lina Youssef",
      role: "Graphic Designer",
      image: woman2,
      feedback:
        "I enjoyed the design courses a lot! Very practical and easy to follow. Highly recommended.",
    },
  ];

  return (
    <section id="testimonials" className="bg-amber-500 dark:bg-gray-900 py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-amber-500 mb-6">
          What Our Learners Say
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-12">
          Thousands of students worldwide are growing with EduHub.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-gray-200 dark:bg-gray-800 rounded-xl p-6 shadow hover:shadow-lg transition"
            >
              <img
                src={t.image}
                alt={t.name}
                className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {t.name}
              </h3>
              <p className="text-amber-500 text-sm mb-3">{t.role}</p>
              <p className="text-gray-600 dark:text-gray-300 text-sm italic">
                "{t.feedback}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
