
import React from 'react';
import type { ImageFile } from '../types';

interface ImagePreviewProps {
  image: ImageFile;
  onReset?: () => void;
  onNewImage: () => void;
}

export const ImagePreview: React.FC<ImagePreviewProps> = ({ image, onReset, onNewImage }) => {
  const imageUrl = `data:${image.mimeType};base64,${image.data}`;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `aestheticlens-edit.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full md:w-3/5 flex-shrink-0 flex flex-col items-center justify-center bg-gray-900/50 rounded-xl p-4">
      <div className="relative w-full aspect-square max-h-[70vh] flex items-center justify-center">
        <img
          src={imageUrl}
          alt="User upload preview"
          className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
        />
      </div>
      <div className="flex items-center gap-4 mt-4">
        <button onClick={handleDownload} className="bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">Download</button>
        {onReset && <button onClick={onReset} className="bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-gray-700 transition-colors">Reset</button>}
        <button onClick={onNewImage} className="bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-gray-700 transition-colors">New Image</button>
      </div>
    </div>
  );
};
