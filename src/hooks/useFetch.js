
import { useState, useEffect, useCallback } from "react";

const API_URL =
  "https://shoppino-e6348-default-rtdb.firebaseio.com";

function useFetch(path) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`${API_URL}/${path}.json`);

      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }

      const result = await response.json();
      setData(result);

      return result;
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  }, [path]);

  useEffect(() => {
    fetchData().catch(() => {});
  }, [fetchData]);

  const sendData = async (
    method,
    value,
    id = "",
    customPath = path
  ) => {
    try {
      setError(null);

      const url = `${API_URL}/${customPath}${
        id ? `/${id}` : ""
      }.json`;

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body:
          method === "DELETE"
            ? null
            : JSON.stringify(value),
      });

      if (!response.ok) {
        throw new Error("Failed to send data");
      }

      const result = await response.json();

      await fetchData();

      return result;
    } catch (error) {
      setError(error.message);
      throw error;
    }
  };

  return {
    data,
    loading,
    error,
    fetchData,
    sendData,
  };
}

export default useFetch;
