
import React from 'react';
import { Sparkles, Menu, X } from 'lucide-react';

const Header = ({ 
  onLogin, 
  onSignUp, 
  user = null, 
  onLogout,
  showMobileMenu = false,
  onToggleMobileMenu
}) => {
  return (
    <header className="p-6 flex justify-between items-center bg-white/80 backdrop-blur-sm border-b border-gray-100">
      <div className="flex items-center space-x-2">
        <Sparkles className="text-pink-500 w-8 h-8" />
        <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">
          SkinCare Pro
        </h1>
      </div>

      <div className="hidden md:flex items-center space-x-4">
        {user ? (
          <UserMenu user={user} onLogout={onLogout} />
        ) : (
          <GuestMenu onLogin={onLogin} onSignUp={onSignUp} />
        )}
      </div>

      <div className="md:hidden">
        <button
          onClick={onToggleMobileMenu}
          className="p-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          {showMobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {showMobileMenu && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-100 md:hidden">
          <div className="p-4 space-y-4">
            {user ? (
              <MobileUserMenu user={user} onLogout={onLogout} />
            ) : (
              <MobileGuestMenu onLogin={onLogin} onSignUp={onSignUp} />
            )}
          </div>
        </div>
      )}
    </header>
  );
};

const UserMenu = ({ user, onLogout }) => (
  <div className="flex items-center space-x-4">
    <span className="text-gray-700 font-medium">Welcome, {user.name}</span>
    <button
      onClick={onLogout}
      className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors"
    >
      Logout
    </button>
  </div>
);

const GuestMenu = ({ onLogin, onSignUp }) => (
  <div className="flex space-x-4">
    <button
      onClick={onLogin}
      className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors"
    >
      Login
    </button>
    <button
      onClick={onSignUp}
      className="px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors font-medium"
    >
      Sign Up
    </button>
  </div>
);

const MobileUserMenu = ({ user, onLogout }) => (
  <div className="space-y-4">
    <div className="text-gray-700 font-medium">Welcome, {user.name}</div>
    <button
      onClick={onLogout}
      className="w-full text-left px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors"
    >
      Logout
    </button>
  </div>
);

const MobileGuestMenu = ({ onLogin, onSignUp }) => (
  <div className="space-y-4">
    <button
      onClick={onLogin}
      className="w-full text-left px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors"
    >
      Login
    </button>
    <button
      onClick={onSignUp}
      className="w-full px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors font-medium"
    >
      Sign Up
    </button>
  </div>
);

export default Header;
