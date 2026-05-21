import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import EquipmentList from './components/EquipmentList';
import BorrowForm from './components/BorrowForm';
import equipmentData from './data/equipmentData';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <nav>
          <Link to="/">Home</Link>
          <Link to="/borrow">Borrow</Link>
          <Link to="/about">About</Link>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<EquipmentList equipment={equipmentData} />} />
            <Route path="/borrow" element={<BorrowForm />} />
            <Route path="/about" element={<p className="p-3">About page coming soon.</p>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;