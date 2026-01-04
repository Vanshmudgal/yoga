import React from 'react';
import EventCard from './EventCard';
import { events } from './data';

const EventsSection = () => {
  return (
    <div>
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
          Upcoming Events
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Join live sessions and workshops with our amazing community
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
      <div className="text-center mt-12">
        <button className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl">
          View All Events
        </button>
      </div>
    </div>
  );
};

export default EventsSection;