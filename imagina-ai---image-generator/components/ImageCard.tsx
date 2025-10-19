
import React from 'react';

interface ImageCardProps {
  imageData: string;
  prompt: string;
}

const ImageCard: React.FC<ImageCardProps> = ({ imageData, prompt }) => {
  const imageUrl = `data:image/jpeg;base64,${imageData}`;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    // Create a filename from the prompt
    const filename = prompt.substring(0, 30).replace(/[^a-z0-9]/gi, '_').toLowerCase() + '.jpeg';
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-2xl transition-all duration-300 ease-in-out transform hover:scale-105">
      <img src={imageUrl} alt={prompt} className="w-full h-auto object-contain" />
      <div className="p-4 bg-gray-800/50">
        <p className="text-sm text-gray-300 truncate mb-4">{prompt}</p>
        <button
          onClick={handleDownload}
          className="w-full bg-indigo-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-indigo-700 transition duration-300 flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
          Download
        </button>
      </div>
    </div>
  );
};

export default ImageCard;
