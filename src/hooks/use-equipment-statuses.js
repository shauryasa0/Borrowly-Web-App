import { useEffect, useState } from 'react';
import { getDatabase, ref, onValue } from 'firebase/database';

export default function useEquipmentStatuses() {
  const [equipmentStatuses, setEquipmentStatuses] = useState({});
  const [statusesError, setStatusesError] = useState(null);

  useEffect(() => {
    const db = getDatabase();
    const statusRef = ref(db, 'equipmentStatus');
    const unsubscribe = onValue(
      statusRef,
      (snapshot) => {
        const data = snapshot.val();
        setEquipmentStatuses(data || {});
        setStatusesError(null);
      },
      (error) => {
        setStatusesError(error.message);
      }
    );

    return unsubscribe;
  }, []);

  return {
    equipmentStatuses,
    statusesError,
  };
}
