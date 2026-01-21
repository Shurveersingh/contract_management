import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import BlueprintCreation from './pages/BlueprintCreation';
import ContractCreation from './pages/ContractCreation';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 text-gray-900 font-sans">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/blueprints/new" element={<BlueprintCreation />} />
          <Route path="/contracts/new" element={<ContractCreation />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
