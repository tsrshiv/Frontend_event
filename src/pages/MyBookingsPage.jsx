import React, { useState, useEffect } from 'react';
import api from '../api';

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/my-bookings')
      .then(res => {
        setBookings(res.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="text-center">Loading your bookings...</p>;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">My Bookings</h2>
      {bookings.length > 0 ? (
        <ul className="space-y-4">
          {bookings.map((booking) => (
            <li key={booking._id} className="border-b pb-2 flex justify-between items-center">
              <div>
                <span className="font-semibold text-lg text-gray-700">{booking.name}</span>
                <p className="text-sm text-gray-500">Date: {new Date(booking.date).toLocaleDateString()}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-600">You have not booked any events yet.</p>
      )}
    </div>
  );
};

export default MyBookingsPage;