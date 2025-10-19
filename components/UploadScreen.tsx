import React, { useState, useCallback } from 'react';

interface UploadScreenProps {
  onImageUpload: (file: File) => void;
}

const FileInput: React.FC<{ onFileSelect: (file: File) => void }> = ({ onFileSelect }) => {
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            onFileSelect(file);
        }
    };

    return (
        <label
            htmlFor="file-upload"
            className="cursor-pointer bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 ease-in-out"
        >
            Upload Photo
            <input
                id="file-upload"
                type="file"
                className="hidden"
                accept="image/png, image/jpeg"
                onChange={handleFileChange}
            />
        </label>
    );
};


export const UploadScreen: React.FC<UploadScreenProps> = ({ onImageUpload }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && (file.type === 'image/png' || file.type === 'image/jpeg')) {
        onImageUpload(file);
    }
  };


  return (
    <div 
      className={`w-full max-w-2xl text-center p-8 bg-gray-800/50 rounded-2xl shadow-2xl border border-gray-700 backdrop-blur-lg transition-all duration-300 ${isDragging ? 'border-purple-500 scale-105' : 'border-gray-700'}`}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="mb-6">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-2 bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
          Welcome to AestheticLens
        </h1>
        <p className="text-lg text-gray-300">
          Transform ordinary photos into extraordinary visuals with one simple command.
        </p>
      </div>
      <div className="flex flex-col items-center justify-center space-y-4 p-8 border-2 border-dashed border-gray-600 rounded-lg">
        <p className="text-gray-400">{isDragging ? 'Drop your image here!' : 'Drag & drop a photo or'}</p>
        <FileInput onFileSelect={onImageUpload} />
      </div>
    </div>
  );
};