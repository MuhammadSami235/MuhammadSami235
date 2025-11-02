import BookingForm from './BookingForm';

export default function Hero() {
  return (
    <section className="relative pt-16 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
              Go anywhere with Uber
            </h1>
            <p className="text-xl text-gray-600 max-w-lg">
              Request a ride, hop in, and go. Choose from a variety of ride options to fit your needs.
            </p>
            
            {/* Booking Form */}
            <BookingForm />
          </div>

          {/* Right Content - Visual Element */}
          <div className="hidden lg:block relative">
            <div className="relative w-full h-[500px] bg-gradient-to-br from-black to-gray-800 rounded-3xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-6 p-8">
                  <div className="w-32 h-32 mx-auto bg-white rounded-full flex items-center justify-center shadow-lg">
                    <div className="text-6xl">🚗</div>
                  </div>
                  <h3 className="text-3xl font-bold text-white">
                    Your ride, your way
                  </h3>
                  <p className="text-gray-300 text-lg">
                    Reliable rides in minutes
                  </p>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-10 right-10 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
              <div className="absolute bottom-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
