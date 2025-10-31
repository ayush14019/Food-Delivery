// import { useEffect , useState} from "react";
// import { MENU_API } from "./constants";

// const useRestaurantmenu = (resId) => {
//   // fetch data
//     const [resInfo, setResInfo] = useState(null);

//   useEffect(() => {
//     fetchData();
//   }, [resId]); // ✅ re-fetch whenever resId changes // resId

//   const fetchData = async () => {
//     const data = await fetch(MENU_API + resId);

//     const json = await data.json();

//     console.log("API Response:", json);
//     setResInfo(json.data); // json.data
//   };

//   return resInfo;
// };

// export default useRestaurantmenu;

import { useEffect, useState } from "react";
// ✅ Import your local mock data file
import mockData from "../Component/mocks/mockResMenu.json";

const useRestaurantmenu = (resId) => {
  const [resInfo, setResInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // This function now simulates an API call using your mock file
    const getMockData = () => {
      setLoading(true);
      setError(null);
      try {
        // Simulate a 1-second network delay to show your shimmer/loading UI
        setTimeout(() => {
          // The actual menu data is inside the 'data' property of your JSON file
          setResInfo(mockData.data);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    getMockData();
  }, [resId]); // The hook will still re-run if the resId changes

  return { resInfo, loading, error };
};

export default useRestaurantmenu;

