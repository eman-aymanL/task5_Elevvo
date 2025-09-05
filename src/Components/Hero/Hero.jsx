import hero from "../../assets/hero.jpg";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center text-center"
    >
      <div
        className="absolute inset-0 bg-cover "
        style={{ backgroundImage: `url(${hero})` }}
      ></div>

      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Learn New Skills Anytime, Anywhere
        </h2>
        <p className="text-lg text-gray-200 max-w-2xl mx-auto mb-8">
          EduHub gives you access to hundreds of courses in programming, design,
          business, and languages. Learn from expert instructors, with updated
          content and certified diplomas.
        </p>
        <a
          href="#pricing"
          className="inline-block bg-amber-500 hover:bg-amber-600 dark:text-gray-900 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Get Started for Free
        </a>
      </div>
    </section>
  );
}
