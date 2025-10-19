
import React from 'react';

interface HeaderProps {
  isLoggedIn: boolean;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isLoggedIn, onLogout }) => {
  return (
    <header className="w-full p-4 flex items-center justify-center shadow-lg bg-gray-900/50 backdrop-blur-sm relative">
      <div className="text-2xl font-bold tracking-wider">
        <span className="bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
          AestheticLens
        </span>
      </div>
      {isLoggedIn && (
        <div className="absolute right-4 md:right-8">
          <button
            onClick={onLogout}
            className="bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors text-sm"
          >
            Logout
          </button>
        </div>
      )}
    </header>
  );
};
