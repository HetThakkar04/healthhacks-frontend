import React, { useState, useEffect } from 'react';
import GlobeComponent from './components/Globe';
import PersonaCard from './components/PersonaCard';
import personasData from './personas.json';
import { convertPersonasToGlobePoints } from './utils/coordinateMapping';
import './index.css';

function App() {
  const [personas, setPersonas] = useState([]);
  const [selectedPersona, setSelectedPersona] = useState(null);

  useEffect(() => {
    // Convert personas data to include lat/lng coordinates
    const personasWithCoordinates = convertPersonasToGlobePoints(personasData);
    setPersonas(personasWithCoordinates);
  }, []);

  const handlePersonaClick = (persona) => {
    setSelectedPersona(persona);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Full Screen Globe */}
      <div className="absolute inset-0">
        <GlobeComponent 
          personas={personas}
          onPersonaClick={handlePersonaClick}
        />
      </div>

      {/* Floating Doctor Information Panel */}
      {selectedPersona && (
        <div className="absolute top-4 right-4 z-10 w-96 max-w-[calc(100vw-2rem)]">
          <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Doctor Information</h2>
              <button
                onClick={() => setSelectedPersona(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <PersonaCard persona={selectedPersona} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
