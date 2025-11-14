import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100">
            <i className="ri-arrow-left-line text-xl text-gray-700"></i>
          </button>
          <h1 className="text-lg font-semibold text-gray-900">Profile</h1>
          <div className="w-8" />
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6 space-y-4">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">
              <i className="ri-user-line text-2xl text-blue-600"></i>
            </div>
            <div>
              <p className="font-semibold text-gray-900">Sarah Johnson</p>
              <p className="text-sm text-gray-600">sarah.johnson@example.com</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-2 shadow-sm divide-y divide-gray-100">
          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50">
            <div className="flex items-center space-x-3">
              <i className="ri-shield-check-line text-xl text-gray-700"></i>
              <span className="text-sm font-medium text-gray-800">Privacy & Security</span>
            </div>
            <i className="ri-arrow-right-s-line text-xl text-gray-400"></i>
          </button>
          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50">
            <div className="flex items-center space-x-3">
              <i className="ri-notification-3-line text-xl text-gray-700"></i>
              <span className="text-sm font-medium text-gray-800">Notifications</span>
            </div>
            <i className="ri-arrow-right-s-line text-xl text-gray-400"></i>
          </button>
          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50">
            <div className="flex items-center space-x-3">
              <i className="ri-translate-2 text-xl text-gray-700"></i>
              <span className="text-sm font-medium text-gray-800">Language</span>
            </div>
            <i className="ri-arrow-right-s-line text-xl text-gray-400"></i>
          </button>
          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50">
            <div className="flex items-center space-x-3">
              <i className="ri-logout-box-r-line text-xl text-red-600"></i>
              <span className="text-sm font-medium text-red-600">Logout</span>
            </div>
            <i className="ri-arrow-right-s-line text-xl text-gray-400"></i>
          </button>
        </div>
      </div>
    </div>
  );
}


