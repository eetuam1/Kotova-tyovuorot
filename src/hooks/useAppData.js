import { useEffect, useState } from "react";
import { loadData, saveData } from "../services/storageService";

// Lataa sovelluksen tiedot ja tallentaa muutokset.
function useAppData() {
  const [data, setData] = useState(loadData);

  useEffect(() => {
    saveData(data);
  }, [data]);

  function updateData(updates) {
    setData((currentData) => ({
      ...currentData,
      ...updates,
    }));
  }

  return {
    data,
    setData,
    updateData,
  };
}

export default useAppData;