import React, { useState, useEffect, useCallback } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import useWebSocket from '../hooks/useWebSocket';
import EventCard from '../components/EventCard';
import MyBookingsPage from './MyBookingsPage';
import AddEventForm from '../components/AddEventForm';

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [view, setView] = useState('events');
  const [showAddForm, setShowAddForm] = useState(false);
  const { logout } = useAuth();

  const fetchEvents = () => {
    api.get('/events').then(res => setEvents(res.data)).catch(console.error);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleSocketMessage = useCallback((message) => {
    setEvents(prevEvents =>
      prevEvents.map(event =>
        event._id === message.eventId
          ? { ...event, available_seats: message.availableSeats }
          : event
      )
    );
  }, []);

  useWebSocket('https://backend-event-7fpw.onrender.com', handleSocketMessage);

  const handleBook = async (eventId) => {
    try {
      await api.post(`/book/${eventId}`);
      alert('Booking successful!');
    } catch (error) {
      alert(`Booking failed: ${error.response?.data?.message || 'Server error'}`);
    }
  };

  const handleEventAdded = () => {
    setShowAddForm(false);
    fetchEvents();
  };

  const NavButton = ({ currentView, targetView, children }) => (
    <button
      onClick={() => setView(targetView)}
      className={`px-4 py-2 rounded-md text-sm font-medium ${
        currentView === targetView
          ? 'bg-blue-600 text-white'
          : 'text-gray-700 hover:bg-gray-200'
      }`}
    >
      {children}
    </button>
  );

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="flex flex-col md:flex-row justify-between items-center mb-8 pb-4 border-b">
        <h1 className="text-4xl font-bold text-gray-800 mb-4 md:mb-0">Event Platform</h1>
        <nav className="flex items-center space-x-2">
          <NavButton currentView={view} targetView="events">Events</NavButton>
          <NavButton currentView={view} targetView="bookings">My Bookings</NavButton>
          <button onClick={() => setShowAddForm(!showAddForm)} className="px-4 py-2 rounded-md text-sm font-medium text-white bg-green-500 hover:bg-green-600">
            {showAddForm ? 'Cancel' : 'Create Event'}
          </button>
          <button onClick={logout} className="px-4 py-2 rounded-md text-sm font-medium text-white bg-red-500 hover:bg-red-600">
            Logout
          </button>
        </nav>
      </header>
      
      <main>
        {showAddForm && <AddEventForm onEventAdded={handleEventAdded} />}
        {view === 'events' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map(event => (
              <EventCard key={event._id} event={event} onBook={handleBook} />
            ))}
          </div>
        ) : (
          <MyBookingsPage />
        )}
      </main>
    </div>
  );
};

export default EventsPage;