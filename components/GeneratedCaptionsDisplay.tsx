
import React from 'react';
import type { GeneratedCaptions } from '../types';

interface GeneratedCaptionsDisplayProps {
  captions: GeneratedCaptions;
}

export const GeneratedCaptionsDisplay: React.FC<GeneratedCaptionsDisplayProps> = ({ captions }) => {
  return (
    <div className="bg-gray-700/50 p-4 rounded-lg border border-gray-600 animate-fade-in">
      <h3 className="text-lg font-semibold mb-2 text-purple-300">Generated Content</h3>
      <div className="space-y-3">
        <div>
          <h4 className="text-sm font-bold text-gray-400 mb-1">CAPTION</h4>
          <p className="text-white bg-gray-800 p-2 rounded">{captions.caption}</p>
        </div>
        <div>
          <h4 className="text-sm font-bold text-gray-400 mb-1">HASHTAGS</h4>
          <div className="flex flex-wrap gap-2">
            {captions.hashtags.map((tag, index) => (
              <span key={index} className="bg-purple-500/30 text-purple-300 text-xs font-medium px-2 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
