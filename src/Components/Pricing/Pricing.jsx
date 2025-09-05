export default function Pricing() {
  const plans = [
    {
      name: "Basic",
      price: "$9/mo",
      features: [
        "Access to free courses",
        "Community support",
        "Limited resources",
      ],
      highlighted: false,
    },
    {
      name: "Pro",
      price: "$29/mo",
      features: [
        "All Basic features",
        "Access to premium courses",
        "Certificates of completion",
        "1-on-1 mentor support",
      ],
      highlighted: true,
    },
    {
      name: "Premium",
      price: "$59/mo",
      features: [
        "All Pro features",
        "Exclusive webinars",
        "Career guidance",
        "Downloadable resources",
      ],
      highlighted: false,
    },
  ]; 

  return (
    <section id="pricing" className="bg-amber-500 dark:bg-gray-800 py-20 px-6">
      <div className=" max-w-6xl mx-auto">
        <h2 className="text-center text-3xl font-bold text-gray-900 dark:text-amber-500 mb-6">
          Choose Your Plan
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-12">
          Flexible pricing for every learner. Upgrade anytime!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="rounded-xl shadow-lg p-8 transition hover:scale-105 bg-gray-200 dark:bg-gray-900 text-gray-900 dark:text-white"
            >
              <h3 className="text-2xl font-semibold mb-4">{plan.name}</h3>
              <p className="text-4xl font-bold mb-6">{plan.price}</p>
              <ul className="space-y-3 mb-6">
                {plan.features.map((f, i) => (
                  <li key={i} className="text-gray-600 dark:text-gray-300">
                     {f}
                  </li>
                ))}
              </ul>
              <button className="w-full py-2 rounded-lg font-medium transition bg-amber-500 text-white dark:text-blue-900 hover:bg-amber-600">
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
