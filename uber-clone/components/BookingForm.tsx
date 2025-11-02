'use client';

import { useState } from 'react';

export default function BookingForm() {
  const [rideType, setRideType] = useState<'now' | 'schedule'>('now');
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log({ rideType, pickup, dropoff });
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 max-w-md">
      {/* Ride Type Toggle */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setRideType('now')}
          className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
            rideType === 'now'
              ? 'bg-black text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Ride now
        </button>
        <button
          onClick={() => setRideType('schedule')}
          className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
            rideType === 'schedule'
              ? 'bg-black text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Schedule
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Pickup Location */}
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 w-3 h-3 bg-black rounded-full"></div>
          <input
            type="text"
            placeholder="Pickup location"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            className="w-full pl-10 pr-4 py-4 border-2 border-gray-200 rounded-lg focus:border-black focus:outline-none transition-colors"
          />
        </div>

        {/* Dropoff Location */}
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 w-3 h-3 bg-gray-400 rounded-sm"></div>
          <input
            type="text"
            placeholder="Dropoff location"
            value={dropoff}
            onChange={(e) => setDropoff(e.target.value)}
            className="w-full pl-10 pr-4 py-4 border-2 border-gray-200 rounded-lg focus:border-black focus:outline-none transition-colors"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-black text-white py-4 rounded-lg font-medium hover:bg-gray-800 transition-colors"
        >
          See prices
        </button>
      </form>

      {/* Quick Actions */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <button className="text-sm text-gray-600 hover:text-black transition-colors">
          Add a favorite location
        </button>
      </div>
    </div>
  );
}
