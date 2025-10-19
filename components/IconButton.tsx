import React from 'react';

interface IconButtonProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
  disabled?: boolean;
}

export const IconButton: React.FC<IconButtonProps> = ({ icon, title, description, onClick, disabled }) => {
  return (
    <button
      onClick={onClick}
      className="bg-gray-700/50 p-4 rounded-lg text-left flex items-center space-x-4 hover:bg-gray-700 transition-all duration-200 border border-gray-600 hover:border-purple-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-gray-700/50 disabled:hover:border-gray-600"
      disabled={disabled}
    >
      <div className="text-purple-400">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-white">{title}</h4>
        <p className="text-sm text-gray-400">{description}</p>
      </div>
    </button>
  );
};