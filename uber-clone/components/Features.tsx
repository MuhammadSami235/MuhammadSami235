export default function Features() {
  const features = [
    {
      emoji: '⏱️',
      title: 'Quick and reliable',
      description: 'Get a ride in minutes with drivers nearby, available 24/7.',
    },
    {
      emoji: '💰',
      title: 'Upfront pricing',
      description: 'Know your fare before you go. No surprises, no hidden fees.',
    },
    {
      emoji: '🛡️',
      title: 'Safety first',
      description: 'Share your trip details with loved ones and get help if you need it.',
    },
    {
      emoji: '🌟',
      title: 'Top-rated drivers',
      description: 'Ride with professional drivers who know the best routes.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Why ride with Uber
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience the convenience and reliability that millions trust every day
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl hover:bg-gray-50 transition-all duration-300 hover:shadow-lg"
            >
              <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {feature.emoji}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
