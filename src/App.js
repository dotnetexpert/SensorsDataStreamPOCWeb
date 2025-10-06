// import React, { useEffect } from "react";
// import Dashboard from "./pages/dashboard/Dashboard";
// import { startConnection } from "./services/signalRService";
// import "./App.css";

// function App() {
//   useEffect(() => {
//     startConnection(
//       (reading) => window.onSensorReading && window.onSensorReading(reading),
//       (stats) => window.onStats && window.onStats(stats),
//       (alert) => window.onSensorAlert && window.onSensorAlert(alert)
//     );
//   }, []);

//   return <Dashboard />;
// }

// export default App;


import React, { useEffect, useState, createContext } from "react";
import Dashboard from "./pages/dashboard/Dashboard";
import { startConnection } from "./services/signalRService";
import "./App.css";

// Create contexts for sensor data
export const SensorReadingContext = createContext([]);
export const SensorStatsContext = createContext({});
export const SensorAlertContext = createContext([]);

function App() {
  const [readings, setReadings] = useState([]);
  const [stats, setStats] = useState({});
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    startConnection(
      (reading) => setReadings(prev => [...prev, reading]), // append new readings
      (stats) => setStats(stats),                            // update stats
      (alert) => setAlerts(prev => [...prev, alert])        // append alerts
    );
  }, []);

  return (
    <SensorReadingContext.Provider value={readings}>
      <SensorStatsContext.Provider value={stats}>
        <SensorAlertContext.Provider value={alerts}>
          <Dashboard />
        </SensorAlertContext.Provider>
      </SensorStatsContext.Provider>
    </SensorReadingContext.Provider>
  );
}

export default App;
