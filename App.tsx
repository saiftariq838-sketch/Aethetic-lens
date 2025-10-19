
import React, { useState, useCallback } from 'react';
import { UploadScreen } from './components/UploadScreen';
import { EditorScreen } from './components/EditorScreen';
import { Header } from './components/Header';
import { LoginScreen } from './components/LoginScreen';
import type { ImageFile, GeneratedCaptions } from './types';
import { editImage, generateCaptionsForImage } from './services/geminiService';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [originalImage, setOriginalImage] = useState<ImageFile | null>(null);
  const [editedImage, setEditedImage] = useState<ImageFile | null>(null);
  const [captions, setCaptions] = useState<GeneratedCaptions | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const imageData = base64String.split(',')[1];
      const imageFile = { data: imageData, mimeType: file.type };
      setOriginalImage(imageFile);
      setEditedImage(null);
      setCaptions(null);
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const handleEdit = useCallback(async (prompt: string, message: string) => {
    if (!originalImage) return;
    setIsLoading(true);
    setLoadingMessage(message);
    setError(null);
    setCaptions(null);
    try {
      const newImageData = await editImage(prompt, originalImage);
      setEditedImage({ data: newImageData, mimeType: 'image/png' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [originalImage]);

  const handleGenerateCaptions = useCallback(async () => {
    const imageToUse = editedImage || originalImage;
    if (!imageToUse) return;
    setIsLoading(true);
    setLoadingMessage('Generating captions...');
    setError(null);
    try {
      const result = await generateCaptionsForImage(imageToUse);
      setCaptions(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, editedImage]);

  const handleReset = () => {
    setEditedImage(null);
    setCaptions(null);
    setError(null);
  };
  
  const handleNewImage = () => {
    setOriginalImage(null);
    setEditedImage(null);
    setCaptions(null);
    setError(null);
  };

  const handleLogin = () => {
    // In a real app, you would perform authentication here.
    // For this demo, we'll just set the logged-in state.
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    handleNewImage(); // Reset all image states
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans flex flex-col">
      <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />
      <main className="flex-grow flex flex-col items-center justify-center p-4 md:p-8">
        {!isLoggedIn ? (
          <LoginScreen onLogin={handleLogin} />
        ) : !originalImage ? (
          <UploadScreen onImageUpload={handleImageUpload} />
        ) : (
          <EditorScreen
            originalImage={originalImage}
            editedImage={editedImage}
            isLoading={isLoading}
            loadingMessage={loadingMessage}
            error={error}
            captions={captions}
            onEdit={handleEdit}
            onGenerateCaptions={handleGenerateCaptions}
            onReset={handleReset}
            onNewImage={handleNewImage}
          />
        )}
      </main>
    </div>
  );
};

export default App;
