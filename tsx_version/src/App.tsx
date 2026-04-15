// src/App.tsx
import React from 'react';
import { MetadataPage } from './components/MetaDataPage';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* The component handles fetching the dataset based on the URL parameter.
        By default, it looks for ?id=00
      */}
      <MetadataPage />
    </div>
  );
}

export default App;