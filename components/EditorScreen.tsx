import React from 'react';
import { ImagePreview } from './ImagePreview';
import { ControlPanel } from './ControlPanel';
import { Loader } from './Loader';
import type { ImageFile, GeneratedCaptions } from '../types';

interface EditorScreenProps {
  originalImage: ImageFile;
  editedImage: ImageFile | null;
  isLoading: boolean;
  loadingMessage: string;
  error: string | null;
  captions: GeneratedCaptions | null;
  onEdit: (prompt: string, message: string) => void;
  onGenerateCaptions: () => void;
  onReset: () => void;
  onNewImage: () => void;
}

export const EditorScreen: React.FC<EditorScreenProps> = ({
  originalImage,
  editedImage,
  isLoading,
  loadingMessage,
  error,
  captions,
  onEdit,
  onGenerateCaptions,
  onReset,
  onNewImage,
}) => {
  return (
    <div className="w-full max-w-7xl h-full flex flex-col md:flex-row gap-8 p-4 bg-gray-800/30 rounded-2xl shadow-lg border border-gray-700 relative">
      {isLoading && <Loader message={loadingMessage} />}
      <ImagePreview 
        image={editedImage || originalImage} 
        onReset={editedImage ? onReset : undefined} 
        onNewImage={onNewImage}
      />
      <ControlPanel 
        onEdit={onEdit} 
        onGenerateCaptions={onGenerateCaptions}
        captions={captions}
        error={error}
        isLoading={isLoading}
      />
    </div>
  );
};