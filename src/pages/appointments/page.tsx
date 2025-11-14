import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

type Appointment = {
  id: number;
  date: string;
  time: string;
  doctor: string;
  specialty: string;
  location: string;
  status: 'Upcoming' | 'Completed' | 'Cancelled';
};

export default function Appointments() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<'Upcoming' | 'Past'>('Upcoming');

  const allAppointments: Appointment[] = [
    {
      id: 1,
      date: '2025-11-18',
      time: '10:30 AM',
      doctor: 'Dr. Emily Carter',
      specialty: 'General Physician',
      location: 'City Health Clinic',
      status: 'Upcoming'
    },
    {
      id: 2,
      date: '2025-10-01',
      time: '03:00 PM',
      doctor: 'Dr. Aaron Patel',
      specialty: 'Dermatology',
      location: 'Downtown Medical Center',
      status: 'Completed'
    }
  ];

  const filtered =
    tab === 'Upcoming'
      ? allAppointments.filter(a => a.status === 'Upcoming')
      : allAppointments.filter(a => a.status !== 'Upcoming');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100">
            <i className="ri-arrow-left-line text-xl text-gray-700"></i>
          </button>
          <h1 className="text-lg font-semibold text-gray-900">Appointments</h1>
          <div className="w-8" />
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6 space-y-4">
        <div className="bg-white p-1 rounded-xl shadow-sm grid grid-cols-2 gap-1">
          <button
            onClick={() => setTab('Upcoming')}
            className={`py-2 rounded-lg text-sm font-medium ${
              tab === 'Upcoming' ? 'bg-blue-600 text-white' : 'text-gray-600'
            }`}
          >
            Upcoming
          </button>
          <button
            onClick={() => setTab('Past')}
            className={`py-2 rounded-lg text-sm font-medium ${
              tab === 'Past' ? 'bg-blue-600 text-white' : 'text-gray-600'
            }`}
          >
            Past
          </button>
        </div>

        <button
          onClick={() => navigate('/appointments/book')}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium shadow hover:bg-blue-700 transition-colors"
        >
          Book Appointment
        </button>

        <div className="space-y-3">
          {filtered.map((appt) => (
            <div key={appt.id} className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-gray-900">{appt.doctor}</p>
                  <p className="text-sm text-gray-600">{appt.specialty}</p>
                  <p className="text-sm text-gray-600 mt-1">{appt.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{appt.date}</p>
                  <p className="text-xs text-gray-600">{appt.time}</p>
                  <span
                    className={`inline-block mt-2 text-xs px-2 py-1 rounded-full ${
                      appt.status === 'Upcoming'
                        ? 'bg-blue-100 text-blue-700'
                        : appt.status === 'Completed'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {appt.status}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center text-sm text-gray-600 py-8">
              No {tab.toLowerCase()} appointments.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


