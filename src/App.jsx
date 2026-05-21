import { useState } from 'react';
import EquipmentList from './components/EquipmentList';
import BorrowForm from './components/BorrowForm';

function App() {
  // Use state to track which "page" is active
  const [currentPage, setCurrentPage] = useState('HOME');

  return (
    <div className="app-container">
      <nav>
        <button onClick={() => setCurrentPage('HOME')}>Home</button>
        <button onClick={() => setCurrentPage('BORROW')}>Borrow</button>
        <button onClick={() => setCurrentPage('ABOUT')}>About</button>
      </nav>

      <main>
        {/* Only the component that matches the state will render */}
        {currentPage === 'HOME' && <EquipmentList />}
        {currentPage === 'BORROW' && <BorrowForm />}
        {currentPage === 'ABOUT' && <p className="p-3">About page coming soon.</p>}
      </main>
    </div>
  );
}

export default App;