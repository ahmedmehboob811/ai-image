
import React from 'react';
import { ClerkProvider } from './hooks/useClerkAuth';
import Header from './components/Header';
import ImageGenerator from './components/ImageGenerator';

const App: React.FC = () => {
  return (
    <ClerkProvider>
      <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
        <Header />
        <main>
          <ImageGenerator />
        </main>
      </div>
    </ClerkProvider>
  );
};

export default App;
