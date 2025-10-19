import React, { useState } from 'react';

interface LoginScreenProps {
  onLogin: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would validate credentials against a backend service.
    // For this simulation, we'll allow login if fields are not empty.
    if (email.trim() && password.trim()) {
      onLogin();
    } else {
      alert("Please enter both email and password.");
    }
  };

  return (
    <div className="w-full max-w-md text-center p-8 bg-gray-800/50 rounded-2xl shadow-2xl border border-gray-700 backdrop-blur-lg">
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-2 bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
          AestheticLens
        </h1>
        <p className="text-lg text-gray-300">
          Sign in to unlock your creativity.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col items-center justify-center space-y-6">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address"
          className="w-full bg-gray-700 text-white p-3 rounded-lg border-2 border-gray-600 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full bg-gray-700 text-white p-3 rounded-lg border-2 border-gray-600 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors"
          required
        />
        <button
          type="submit"
          className="w-full cursor-pointer bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 ease-in-out"
        >
          Login
        </button>
      </form>
       <p className="text-gray-400 text-sm mt-6">
          Don't have an account?{' '}
          <a href="#" className="font-semibold text-purple-400 hover:text-purple-300">
            Sign Up
          </a>
        </p>
    </div>
  );
};