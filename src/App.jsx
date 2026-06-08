import { useState, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { getDatabase, ref, onValue } from 'firebase/database';
import Header from './components/Header';
import Footer from './components/Footer';
import EquipmentList from './components/EquipmentList';
import BorrowForm from './components/BorrowForm';
import EquipmentDetail from './components/EquipmentDetail';
import AboutPage from './components/AboutPage';
import equipmentData from './data/equipmentData';

function App() {
  const [borrowRequests, setBorrowRequests] = useState([]);
  const [requestsLoading, setRequestsLoading] = useState(true);
  const [requestsError, setRequestsError] = useState(null);
  const [equipmentStatuses, setEquipmentStatuses] = useState({});

  useEffect(() => {
    const db = getDatabase();
    const requestsRef = ref(db, 'borrowRequests');
    const unsubscribe = onValue(
      requestsRef,
      (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const requestsArray = Object.keys(data).map((key) => {
            return { id: key, ...data[key] };
          });
          setBorrowRequests(requestsArray);
        } else {
          setBorrowRequests([]);
        }
        setRequestsLoading(false);
      },
      (error) => {
        setRequestsError(error.message);
        setRequestsLoading(false);
      }
    );
    return unsubscribe;
  }, []);

  useEffect(() => {
    const db = getDatabase();
    const statusRef = ref(db, 'equipmentStatus');
    const unsubscribe = onValue(statusRef, (snapshot) => {
      const data = snapshot.val();
      setEquipmentStatuses(data || {});
    });
    return unsubscribe;
  }, []);

  const mergedEquipment = equipmentData.map((item) => {
    if (equipmentStatuses[item.id]) {
      return { ...item, status: equipmentStatuses[item.id] };
    }
    return item;
  });

  return (
    <BrowserRouter>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={
            <EquipmentList
              equipment={mergedEquipment}
              borrowRequests={borrowRequests}
              requestsLoading={requestsLoading}
              requestsError={requestsError}
            />
          } />
          <Route path="/log" element={
            <EquipmentList
              equipment={mergedEquipment}
              borrowRequests={borrowRequests}
              requestsLoading={requestsLoading}
              requestsError={requestsError}
            />
          } />
          <Route path="/detail/:id" element={<EquipmentDetail items={mergedEquipment} />} />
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
