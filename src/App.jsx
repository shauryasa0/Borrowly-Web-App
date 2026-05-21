import { useState } from 'react';
import EquipmentList from './EquipmentList';
import BorrowForm from './BorrowForm';
import AboutPage from './AboutPage';

function App() {
  // Use state to track which "page" is active
  const [currentPage, setCurrentPage] = useState('HOME');

  return (
    <BrowserRouter>
      <div className="app-container">
        <nav>
          <Link to="/">Home</Link>
          <Link to="/borrow">Borrow</Link>
          <Link to="/about">About</Link>
        </nav>

      <main>
        {/* Only the component that matches the state will render */}
        {currentPage === 'HOME' && <EquipmentList />}
        {currentPage === 'BORROW' && <BorrowForm />}
        {currentPage === 'ABOUT' && <AboutPage />}
      </main>
    </div>
  );
}

export default App;