import { useEffect, useState } from 'react';
import { getDatabase, ref, onValue } from 'firebase/database';

export default function useBorrowRequests() {
  const [borrowRequests, setBorrowRequests] = useState([]);
  const [requestsLoading, setRequestsLoading] = useState(true);
  const [requestsError, setRequestsError] = useState(null);

  useEffect(() => {
    const db = getDatabase();
    const requestsRef = ref(db, 'borrowRequests');
    const unsubscribe = onValue(
      requestsRef,
      (snapshot) => {
        const data = snapshot.val();
        const requestsArray = data
          ? Object.keys(data).map((key) => {
              return { id: key, ...data[key] };
            })
          : [];

        setBorrowRequests(requestsArray);
        setRequestsLoading(false);
      },
      (error) => {
        setRequestsError(error.message);
        setRequestsLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  return {
    borrowRequests,
    requestsLoading,
    requestsError,
  };
}
