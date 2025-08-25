import React from 'react';
import { Upload, Settings, LogOut, Book, Briefcase, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Sidebar = ({ activeSection, setActiveSection }) => {
  const navigate = useNavigate();

  const menuItems = [
    { id: 'learning', label: 'Learning Modules', icon: Book },
    { id: 'interview', label: 'Prepare for Upcoming Interview', icon: Briefcase },
    { id: 'negotiate', label: 'Negotiate', icon: MessageSquare },
  ];

  const bottomItems = [
    { id: 'upload', label: 'Upload Resume', icon: Upload },
    { id: 'settings', label: 'Settings', icon: Settings },
    {
      id: 'signout',
      label: 'Sign Out',
      icon: LogOut,
      onClick: () => {
        // ✅ Clear localStorage
        localStorage.clear();
        // ✅ Redirect to login
        navigate('/login', { replace: true });
      },
    },
  ];

  return (
    <div className="bg-white w-64 h-screen shadow-sm border-r border-gray-200 flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-blue-600">Navryt</h1>
      </div>

      <div className="px-4 mb-8">
        <p className="text-sm font-medium text-gray-500 mb-4">Menu</p>
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center justify-start text-left px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  activeSection === item.id
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className="mr-3 h-5 w-5" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto px-4 pb-6">
        <div className="space-y-2">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={item.onClick}
                className="w-full flex items-center justify-start text-left px-3 py-2 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors"
              >
                <Icon className="mr-3 h-5 w-5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
