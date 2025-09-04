import React from 'react';

const EventCard = ({ event, onBook }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md transition-transform transform hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">{event.name}</h2>
        <p className="text-gray-600 my-3">{event.description}</p>
        <p className="text-sm text-gray-500">Date: {new Date(event.date).toLocaleString()}</p>
      </div>
      <div className="flex justify-between items-center mt-4 pt-4 border-t">
        <span className={`font-bold text-lg ${event.available_seats < 10 && event.available_seats > 0 ? 'text-orange-500' : event.available_seats === 0 ? 'text-red-500' : 'text-green-600'}`}>
          Seats Left: {event.available_seats}
        </span>
        <button
          onClick={() => onBook(event._id)}
          disabled={event.available_seats === 0}
          className="bg-blue-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {event.available_seats > 0 ? 'Book Now' : 'Sold Out'}
        </button>
      </div>
    </div>
  );
};

export default EventCard;