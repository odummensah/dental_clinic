import React, { useState } from 'react';

const App = () => {
  const [appointments, setAppointments] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    service: 'Dental',
    date: '',
    time: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.date || !formData.time) {
      alert('Please fill in all fields');
      return;
    }

    setAppointments((prev) => [...prev, formData]);

    setFormData({
      name: '',
      service: 'Dental',
      date: '',
      time: '',
    });
  };

  return (
    <div className="min-h-screen bg-cover bg-center relative"style={{ backgroundImage:"url('https://images.unsplash.com/photo-1588776814546-9ff73c58b8cf?auto=format&fit=crop&w=1600&q=80')",
      }}>
      
      {/* Content Container */}
      <div className="relative z-10">
        {/* Navbar */}
        <nav className="bg-cyan-600 bg-opacity-90 text-white px-4 py-4 shadow-md">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center">
            <h1 className="text-xl font-bold mb-2 sm:mb-0">Millenium City Clinic App</h1>
            <ul className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-6">
              <li><a href="#booking" className="hover:underline">Book</a></li>
              <li><a href="#about" className="hover:underline">About</a></li>
            </ul>
          </div>
        </nav>

        {/* Booking Form */}
        <div id="booking" className="max-w-xl mx-auto mt-10 bg-white/90 p-4 sm:p-6 rounded-lg shadow-lg">
          <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-center text-blue-700">
            Clinic Appointment Booking
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-medium text-gray-700">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block font-medium text-gray-700">Service</label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Dental">Dental</option>
                <option value="Optical">Optical</option>
                <option value="Orthopedic">Orthopedic</option>
              </select>
            </div>

            <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
              <div className="flex-1">
                <label className="block font-medium text-gray-700">Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="flex-1">
                <label className="block font-medium text-gray-700">Time</label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
            >
              Book Appointment
            </button>
          </form>
        </div>

        {/* Appointments */}
        <div className="max-w-xl mx-auto mt-10 px-4">
          <h3 className="text-lg sm:text-xl font-semibold mb-4 text-white">Booked Appointments</h3>
          {appointments.length === 0 ? (
            <p className="text-white/80">No appointments booked yet.</p>
          ) : (
            <ul className="space-y-2">
              {appointments.map((appt, index) => (
                <li
                  key={index}
                  className="bg-white/90 p-4 rounded-md shadow-sm border border-gray-200"
                >
                  <p>
                    <strong>{appt.name}</strong> booked a{' '}
                    <em>{appt.service}</em> appointment
                  </p>
                  <p>
                    Date: <strong>{appt.date}</strong> at{' '}
                    <strong>{appt.time}</strong>
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* About Section */}
        <div
          id="about"
          className="max-w-xl mx-auto mt-16 mb-10 bg-white/90 p-4 sm:p-6 rounded-lg shadow-lg"
        >
          <h3 className="text-lg sm:text-xl font-bold text-cyan-700 mb-4">
            About This App
          </h3>
          <p className="text-gray-700 text-sm sm:text-base">
            This Clinic Appointment Booking app allows clients to easily schedule appointments with dental, optical, and orthopedic specialists. It’s built with React and Tailwind CSS and is fully responsive with a modern blurred background aesthetic.
          </p>
        </div>
        {/* Footer */}
        <footer className="bg-cyan-600 bg-opacity-90 text-white text-center py-4">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Clinic App. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
