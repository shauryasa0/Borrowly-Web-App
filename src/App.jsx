import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import EquipmentList from './components/EquipmentList';
import BorrowForm from './components/BorrowForm';
import EquipmentDetail from './components/EquipmentDetail';
import AboutPage from './components/AboutPage';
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
            <Route path="/detail/:id" element={<EquipmentDetail items={equipmentData} />} />
            <Route path="/borrow" element={<BorrowForm />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;