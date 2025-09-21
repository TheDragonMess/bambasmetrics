import { useEffect, useState } from "react";

export const useFetchApiData = (customerId, apiKey, url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!customerId || !apiKey) return;

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`${url}${customerId}`, {
          headers: {
            "Content-Type": "application/json",
            "x-api-key": apiKey
          }
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const json = await response.json();
        console.log;
        setData(json);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [customerId, url]);

  return { data, loading, error };
};
export default useFetchApiData;
