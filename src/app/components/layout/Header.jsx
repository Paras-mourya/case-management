'use client';
import { Menu, User } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Header({ onMenuClick }) {
  const pathname = usePathname();
  const [userEmail, setUserEmail] = useState('Admin User');

  useEffect(() => {
    const email = localStorage.getItem('userEmail');
    if (email) {
      setUserEmail(email);
    }
  }, []);

  const getPageTitle = () => {
    if (pathname.includes('all-cases')) return 'All Cases';
    if (pathname.includes('add-case')) return 'Add New Case';
    if (pathname.includes('clients')) return 'Clients';
    if (pathname.includes('settings')) return 'Settings';
    return 'Dashboard';
  };

  return (
    <header className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <Menu className="w-6 h-6 text-gray-600" />
          </button>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            {getPageTitle()}
          </h1>
        </div>
        <div className="flex items-center space-x-3">
          <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg">
            <User className="w-5 h-5" />
            <span className="max-w-[150px] truncate">{userEmail}</span>
          </div>
        </div>
      </div>
    </header>
  );
}