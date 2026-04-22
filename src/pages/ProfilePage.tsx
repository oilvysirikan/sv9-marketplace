import { User, Settings, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/auth';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { icon: User, label: 'My Listings', onClick: () => navigate('/') },
    { icon: Settings, label: 'Settings', onClick: () => navigate('/settings') },
    { icon: LogOut, label: 'Logout', onClick: handleLogout, danger: true },
  ];

  return (
    <div className="pb-20">
      <div className="bg-white p-6 border-b border-gray-200">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            {user?.name?.[0] || 'U'}
          </div>
          <div>
            <h1 className="text-xl font-bold">{user?.name || 'User'}</h1>
            <p className="text-sm text-gray-500">{user?.email || ''}</p>
            <p className="text-sm text-gray-400">{user?.role || ''}</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-2">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={index}
              onClick={item.onClick}
              className={`w-full flex items-center gap-3 p-4 rounded-lg ${
                item.danger ? 'bg-red-50 text-red-600' : 'bg-white hover:bg-gray-50'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="p-4">
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h2 className="font-bold mb-3">Stats</h2>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-xl font-bold">12</div>
              <div className="text-xs text-gray-600">Listings</div>
            </div>
            <div>
              <div className="text-xl font-bold">45</div>
              <div className="text-xs text-gray-600">Sold</div>
            </div>
            <div>
              <div className="text-xl font-bold">4.8</div>
              <div className="text-xs text-gray-600">Rating</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
