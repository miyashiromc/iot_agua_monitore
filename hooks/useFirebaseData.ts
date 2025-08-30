
import { useState, useEffect } from 'react';
import { database } from '../services/firebase';
import { ref, onValue, query, limitToLast, off } from "firebase/database";

export function useFirebaseData<T,>(path: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const dbRef = query(ref(database, path), limitToLast(50));

    const unsubscribe = onValue(dbRef, (snapshot) => {
      try {
        if (snapshot.exists()) {
          const rawData = snapshot.val();
          const parsedData = Object.keys(rawData).map(key => ({
            id: key,
            ...rawData[key]
          }));
          setData(parsedData);
        } else {
          setData([]);
        }
      } catch (e) {
        setError("Failed to parse data.");
        console.error(e);
      } finally {
        setLoading(false);
      }
    }, (error) => {
      setError(error.message);
      setLoading(false);
      console.error(error);
    });

    // Cleanup subscription on unmount
    return () => {
      off(dbRef, 'value', unsubscribe);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);

  return { data, loading, error };
}
