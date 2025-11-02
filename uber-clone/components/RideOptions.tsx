'use client';

export default function RideOptions() {
  const rideTypes = [
    {
      name: 'UberX',
      emoji: '🚗',
      description: 'Affordable, everyday rides',
      capacity: '1-4 people',
      price: '$',
    },
    {
      name: 'Comfort',
      emoji: '🚙',
      description: 'Newer cars with extra legroom',
      capacity: '1-4 people',
      price: '$$',
    },
    {
      name: 'UberXL',
      emoji: '🚐',
      description: 'Affordable rides for groups up to 6',
      capacity: '1-6 people',
      price: '$$',
    },
    {
      name: 'Black',
      emoji: '🚘',
      description: 'Premium rides in luxury cars',
      capacity: '1-4 people',
      price: '$$$',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Choose your ride
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Select the option that fits your needs and budget
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {rideTypes.map((ride, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group border-2 border-transparent hover:border-black"
            >
              <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {ride.emoji}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {ride.name}
              </h3>
              <p className="text-gray-600 mb-3 min-h-[48px]">
                {ride.description}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span className="text-sm text-gray-500">{ride.capacity}</span>
                <span className="text-lg font-bold text-gray-900">{ride.price}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="px-8 py-4 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-colors text-lg">
            View all ride options
          </button>
        </div>
      </div>
    </section>
  );
}
