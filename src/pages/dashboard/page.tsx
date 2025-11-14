
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();
  const [waterIntake, setWaterIntake] = useState(6);
  const [steps, setSteps] = useState(8420);

  const recentReports = [
    {
      id: 1,
      date: '2024-01-15',
      symptoms: 'Headache, Fatigue',
      severity: 'Moderate',
      status: 'Completed'
    },
    {
      id: 2,
      date: '2024-01-12',
      symptoms: 'Cough, Sore throat',
      severity: 'Mild',
      status: 'Completed'
    }
  ];

  const dailyTip = "Stay hydrated! Drinking 8 glasses of water daily helps maintain optimal body function and can prevent many health issues.";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold text-gray-900">CarePulse</span>
            <div className="flex items-center space-x-3">
              <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                <i className="ri-notification-line text-gray-600"></i>
              </button>
              <button className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <i className="ri-user-line text-blue-600"></i>
              </button>
            </div>
          </div>
          <div className="mt-3">
            <h1 className="text-xl font-bold text-gray-800">Good morning, Sarah</h1>
            <p className="text-sm text-gray-600">How are you feeling today?</p>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Main CTA - AI Symptom Checker */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h2 className="text-xl font-bold mb-2">AI Symptom Checker</h2>
              <p className="text-blue-100 mb-4">Get instant health insights powered by AI</p>
              <button
                onClick={() => navigate('/symptom-checker')}
                className="bg-white text-blue-600 px-6 py-3 rounded-xl font-medium hover:bg-blue-50 transition-colors"
              >
                Check Symptoms
              </button>
            </div>
            <div className="w-20 h-20 bg-blue-500/30 rounded-full flex items-center justify-center">
              <i className="ri-stethoscope-line text-3xl"></i>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => navigate('/appointments')}
            className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-3">
              <i className="ri-calendar-check-line text-xl text-green-600"></i>
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">Book Appointment</h3>
            <p className="text-xs text-gray-600">Find doctors near you</p>
          </button>

          <button
            onClick={() => navigate('/tracking')}
            className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-3">
              <i className="ri-heart-pulse-line text-xl text-purple-600"></i>
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">Health Tracking</h3>
            <p className="text-xs text-gray-600">Monitor vitals</p>
          </button>
        </div>

        {/* Daily Health Tracking */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Today's Health</h3>
          
          <div className="space-y-4">
            {/* Water Intake */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <i className="ri-drop-line text-blue-600"></i>
                </div>
                <div>
                  <p className="font-medium text-gray-800">Water Intake</p>
                  <p className="text-sm text-gray-600">{waterIntake}/8 glasses</p>
                </div>
              </div>
              <button
                onClick={() => setWaterIntake(prev => Math.min(prev + 1, 8))}
                className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white"
              >
                <i className="ri-add-line"></i>
              </button>
            </div>

            {/* Steps */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <i className="ri-footprint-line text-orange-600"></i>
                </div>
                <div>
                  <p className="font-medium text-gray-800">Steps</p>
                  <p className="text-sm text-gray-600">{steps.toLocaleString()}/10,000</p>
                </div>
              </div>
              <div className="w-16 h-2 bg-gray-200 rounded-full">
                <div
                  className="h-2 bg-orange-500 rounded-full"
                  style={{ width: `${Math.min((steps / 10000) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Reports */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">Recent Reports</h3>
            <button
              onClick={() => navigate('/reports')}
              className="text-blue-600 text-sm font-medium"
            >
              View All
            </button>
          </div>
          
          <div className="space-y-3">
            {recentReports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div className="flex-1">
                  <p className="font-medium text-gray-800 text-sm">{report.symptoms}</p>
                  <p className="text-xs text-gray-600">{report.date}</p>
                </div>
                <div className="text-right">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    report.severity === 'Mild' ? 'bg-green-100 text-green-700' :
                    report.severity === 'Moderate' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {report.severity}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Daily AI Tip */}
        <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl p-6 text-white">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-teal-400/30 rounded-full flex items-center justify-center flex-shrink-0">
              <i className="ri-lightbulb-line text-xl"></i>
            </div>
            <div>
              <h3 className="font-bold mb-2">Daily Health Tip</h3>
              <p className="text-teal-100 text-sm leading-relaxed">{dailyTip}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="max-w-md mx-auto grid grid-cols-4 py-2">
          <button className="flex flex-col items-center py-2 text-blue-600">
            <i className="ri-home-line text-xl mb-1"></i>
            <span className="text-xs font-medium">Home</span>
          </button>
          <button
            onClick={() => navigate('/symptom-checker')}
            className="flex flex-col items-center py-2 text-gray-500"
          >
            <i className="ri-stethoscope-line text-xl mb-1"></i>
            <span className="text-xs">Symptoms</span>
          </button>
          <button
            onClick={() => navigate('/appointments')}
            className="flex flex-col items-center py-2 text-gray-500"
          >
            <i className="ri-calendar-line text-xl mb-1"></i>
            <span className="text-xs">Appointments</span>
          </button>
          <button
            onClick={() => navigate('/profile')}
            className="flex flex-col items-center py-2 text-gray-500"
          >
            <i className="ri-user-line text-xl mb-1"></i>
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
