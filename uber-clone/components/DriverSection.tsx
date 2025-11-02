export default function DriverSection() {
  return (
    <section id="drive" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <div className="relative w-full h-[400px] bg-gradient-to-br from-gray-900 to-black rounded-3xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-6 p-8">
                  <div className="w-32 h-32 mx-auto bg-white rounded-full flex items-center justify-center shadow-lg">
                    <div className="text-6xl">💼</div>
                  </div>
                  <h3 className="text-3xl font-bold text-white">
                    Drive when you want
                  </h3>
                  <p className="text-gray-300 text-lg">
                    Make money on your schedule
                  </p>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-10 left-10 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
              <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-6 order-1 lg:order-2">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
              Drive with Uber
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Make money on your schedule with deliveries or rides—or both. You can use your own car or choose a rental through Uber.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="text-3xl">✓</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    Set your own hours
                  </h3>
                  <p className="text-gray-600">
                    You decide when and how often you drive
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="text-3xl">✓</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    Get paid weekly
                  </h3>
                  <p className="text-gray-600">
                    Cash out up to 5 times a day with Instant Pay
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="text-3xl">✓</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    Earn on your terms
                  </h3>
                  <p className="text-gray-600">
                    Keep 100% of your tips and earn promotions
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button className="px-8 py-4 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-colors text-lg">
                Sign up to drive
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
