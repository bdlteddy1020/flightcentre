import { useEffect, useState } from 'react';
import destinationApi from '../api/destinationApi';

const useDestinations = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    destinationApi
      .getAll()
      .then((data) => {
        if (!cancelled) setDestinations(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { destinations, loading, error };
};

export default useDestinations;
