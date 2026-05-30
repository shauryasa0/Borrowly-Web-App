import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import EquipmentList from './components/EquipmentList';
import BorrowForm from './components/BorrowForm';
import EquipmentDetail from './components/EquipmentDetail';
import AboutPage from './components/AboutPage';
import equipmentData from './data/equipmentData';

function App() {
  return (
    <BrowserRouter>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<EquipmentList equipment={equipmentData} />} />
          <Route path="/log" element={<EquipmentList equipment={equipmentData} />} />
          <Route path="/detail/:id" element={<EquipmentDetail items={equipmentData} />} />
          <Route path="/borrow" element={<BorrowForm />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
