import React, { useState } from 'react';
import api from '../api';

const AddEventForm = ({ onEventAdded }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [seats, setSeats] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const newEventData = {
        name,
        description,
        date: new Date(date).toISOString(),
        available_seats: seats,
      };
      await api.post('/events', newEventData);
      alert('Event added successfully!');
      onEventAdded();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add event.');
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg max-w-2xl mx-auto my-8">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Create a New Event</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Event Name" value={name} onChange={(e) => setName(e.target.value)} required className="w-full p-2 border rounded" />
        <textarea placeholder="Event Description" value={description} onChange={(e) => setDescription(e.target.value)} required className="w-full p-2 border rounded" />
        <input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} required className="w-full p-2 border rounded" />
        <input type="number" placeholder="Available Seats" value={seats} onChange={(e) => setSeats(e.target.value)} required className="w-full p-2 border rounded" />
        <button type="submit" className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600 font-semibold">Add Event</button>
      </form>
    </div>
  );
};

export default AddEventForm;