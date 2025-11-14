import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function HealthTracking() {
  const navigate = useNavigate();
  const [hydration, setHydration] = useState(6);
  const [steps, setSteps] = useState(8420);
  const [heartRate] = useState(72);
  const [sleep] = useState(7.2);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100">
            <i className="ri-arrow-left-line text-xl text-gray-700"></i>
          </button>
          <h1 className="text-lg font-semibold text-gray-900">Health Tracking</h1>
          <div className="w-8" />
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6 space-y-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <i className="ri-drop-line text-blue-600"></i>
              </div>
              <div>
                <p className="font-medium text-gray-800">Water Intake</p>
                <p className="text-sm text-gray-600">{hydration}/8 glasses</p>
              </div>
            </div>
            <button
              onClick={() => setHydration(prev => Math.min(prev + 1, 8))}
              className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white"
            >
              <i className="ri-add-line"></i>
            </button>
          </div>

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
            <div className="w-24 h-2 bg-gray-200 rounded-full">
              <div
                className="h-2 bg-orange-500 rounded-full"
                style={{ width: `${Math.min((steps / 10000) * 100, 100)}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <i className="ri-heart-line text-red-600"></i>
              </div>
              <div>
                <p className="font-medium text-gray-800">Resting Heart Rate</p>
                <p className="text-sm text-gray-600">{heartRate} bpm</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <i className="ri-moon-line text-purple-600"></i>
              </div>
              <div>
                <p className="font-medium text-gray-800">Sleep</p>
                <p className="text-sm text-gray-600">{sleep} hrs</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


