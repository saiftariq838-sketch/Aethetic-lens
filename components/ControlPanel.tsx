import React, { useState } from 'react';
import { IconButton } from './IconButton';
import { MAGIC_TOOLS } from '../constants';
import { GeneratedCaptionsDisplay } from './GeneratedCaptionsDisplay';
import type { GeneratedCaptions } from '../types';

interface ControlPanelProps {
  onEdit: (prompt: string, message: string) => void;
  onGenerateCaptions: () => void;
  captions: GeneratedCaptions | null;
  error: string | null;
  isLoading: boolean;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({ onEdit, onGenerateCaptions, captions, error, isLoading }) => {
  const [prompt, setPrompt] = useState('');

  const handlePromptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onEdit(prompt, `Applying your vision: "${prompt}"`);
    }
  };

  const handleMagicToolClick = (toolPrompt: string, loadingMessage: string) => {
    setPrompt(toolPrompt);
    onEdit(toolPrompt, loadingMessage);
  };

  return (
    <div className="w-full md:w-2/5 flex flex-col space-y-6 p-4">
      <fieldset disabled={isLoading} className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold mb-3 bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">Describe Your Vision</h2>
          <form onSubmit={handlePromptSubmit} className="flex gap-2">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., Make it look like an old film photo..."
              className="w-full bg-gray-700 text-white p-3 rounded-lg border-2 border-gray-600 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors disabled:opacity-50"
              rows={3}
            />
            <button type="submit" className="self-end bg-purple-600 text-white font-semibold p-3 rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" disabled={!prompt.trim()}>
               Go
            </button>
          </form>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-3 text-gray-300">Magic Tools</h3>
          <div className="grid grid-cols-2 gap-4">
            {MAGIC_TOOLS.map(tool => (
              <IconButton 
                key={tool.title} 
                icon={tool.icon} 
                title={tool.title} 
                description={tool.description} 
                onClick={() => handleMagicToolClick(tool.prompt, tool.loadingMessage)} 
                disabled={isLoading}
              />
            ))}
            <IconButton
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h2zm10 0h5a2 2 0 012 2v5a2 2 0 01-2 2h-5a2 2 0 01-2-2V5a2 2 0 012-2zM7 14h10a2 2 0 012 2v5a2 2 0 01-2 2H7a2 2 0 01-2-2v-5a2 2 0 012-2z" /></svg>
              }
              title="AI Captions"
              description="Generate creative captions & hashtags"
              onClick={onGenerateCaptions}
              disabled={isLoading}
            />
          </div>
        </div>
      </fieldset>
      
      {error && <div className="bg-red-500/20 text-red-300 p-3 rounded-lg">{error}</div>}

      {captions && <GeneratedCaptionsDisplay captions={captions} />}
    </div>
  );
};