
import React, { useState } from 'react';
import { useUser } from '../hooks/useClerkAuth';
import { generateImageFromPrompt } from '../services/geminiService';
import { AspectRatio } from '../types';
import { ASPECT_RATIOS } from '../constants';
import Spinner from './Spinner';
import ImageCard from './ImageCard';

const ImageGenerator: React.FC = () => {
  const { isSignedIn } = useUser();
  const [prompt, setPrompt] = useState<string>('A photorealistic image of a futuristic city on Mars, with sleek buildings and flying vehicles');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastPrompt, setLastPrompt] = useState<string>('');

  const handleGenerate = async () => {
    if (!prompt.trim() || !isSignedIn) return;

    setIsLoading(true);
    setGeneratedImage(null);
    setError(null);
    setLastPrompt(prompt);

    try {
      const imageData = await generateImageFromPrompt(prompt, aspectRatio);
      setGeneratedImage(imageData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full gap-4 text-center p-8">
          <Spinner />
          <p className="text-lg font-medium text-gray-300">Generating your masterpiece...</p>
          <p className="text-sm text-gray-500">This can take a moment. Please wait.</p>
        </div>
      );
    }
    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-full bg-red-900/20 rounded-lg p-8 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
           <h3 className="text-xl font-semibold text-red-300">Generation Failed</h3>
          <p className="text-red-400 mt-2">{error}</p>
        </div>
      );
    }
    if (generatedImage) {
      return <ImageCard imageData={generatedImage} prompt={lastPrompt} />;
    }
    return (
      <div className="flex flex-col items-center justify-center h-full text-center border-2 border-dashed border-gray-700 rounded-lg p-8">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <h3 className="text-xl font-semibold text-gray-400">Your image will appear here</h3>
        <p className="text-gray-500 mt-2">Enter a prompt and click "Generate" to create a new image.</p>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Controls Column */}
        <div className="lg:col-span-1 bg-gray-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">Create Your Image</h2>
          
          <div className="space-y-6">
            <div>
              <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">
                Prompt
              </label>
              <textarea
                id="prompt"
                rows={5}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., A majestic lion wearing a crown in a fantasy forest"
                className="w-full bg-gray-700 border border-gray-600 rounded-md p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                disabled={isLoading || !isSignedIn}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Aspect Ratio
              </label>
              <div className="grid grid-cols-3 gap-2">
                {ASPECT_RATIOS.map(({ label, value }) => (
                  <button
                    key={value}
                    onClick={() => setAspectRatio(value)}
                    disabled={isLoading || !isSignedIn}
                    className={`px-3 py-2 text-sm rounded-md transition ${
                      aspectRatio === value
                        ? 'bg-indigo-600 text-white font-semibold shadow-md'
                        : 'bg-gray-700 hover:bg-gray-600'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              {isSignedIn ? (
                <button
                  onClick={handleGenerate}
                  disabled={isLoading || !prompt.trim()}
                  className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:from-purple-600 hover:to-indigo-700 transition duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isLoading ? <><Spinner /> Generating...</> : 'Generate Image'}
                </button>
              ) : (
                <div className="text-center p-4 bg-yellow-900/30 text-yellow-300 rounded-md">
                  Please sign in to generate images.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Image Display Column */}
        <div className="lg:col-span-2 min-h-[60vh] flex items-center justify-center bg-gray-800 p-6 rounded-lg shadow-lg">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default ImageGenerator;
