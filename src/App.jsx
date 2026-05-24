import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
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
          <NavLink to="/">Home</NavLink>
          <NavLink to="/borrow">Borrow</NavLink>
          <NavLink to="/about">About</NavLink>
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