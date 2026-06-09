import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import AboutPage from './components/about-page';
import BorrowForm from './components/borrow-form';
import EquipmentDetail from './components/equipment-detail';
import EquipmentList from './components/equipment-list';
import AddItemForm from './components/add-item';
import Header from './components/header';
import Footer from './components/footer';
import equipmentData from './data/equipment-data';
import useBorrowRequests from './hooks/use-borrow-requests';
import useEquipmentStatuses from './hooks/use-equipment-statuses';

function App() {
  const {
    equipmentStatuses,
    statusesError,
  } = useEquipmentStatuses();
  const {
    borrowRequests,
    requestsLoading,
    requestsError,
  } = useBorrowRequests();

  const mergedEquipment = equipmentData.map((item) => {
    if (equipmentStatuses[item.id]) {
      return { ...item, status: equipmentStatuses[item.id] };
    }
    return item;
  });
  const logView = (
    <EquipmentList
      equipment={mergedEquipment}
      borrowRequests={borrowRequests}
      requestsLoading={requestsLoading}
      requestsError={requestsError}
      statusesError={statusesError}
    />
  );

  return (
    <BrowserRouter>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={logView} />
          <Route path="/log" element={logView} />
          <Route
            path="/detail/:id"
            element={<EquipmentDetail items={mergedEquipment} statusesError={statusesError} />}
          />
          <Route path="/borrow" element={<BorrowForm />} />
          <Route path="/add-item" element={<AddItemForm />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
