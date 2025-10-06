// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import React, { useState, useEffect, useRef } from "react";
// import "./AlertList.css"; // external CSS for styling

// const AlertList = () => {
//   const [alerts, setAlerts] = useState([]);
//   const lastAlertTime = useRef({});

//   useEffect(() => {
//     const handleAlert = (reading) => {
//       const now = Date.now();
//       const key = reading.sensorType;

//       if (!lastAlertTime.current[key] || now - lastAlertTime.current[key] > 5000) {
//         lastAlertTime.current[key] = now;
//         setAlerts(prev => [reading, ...prev].slice(0, 4)); // only 4 alerts
//         toast.error(`⚠️ ${reading.sensorType.toUpperCase()} anomaly: ${reading.value}`, {
//           position: "top-right",
//           autoClose: 4000,
//           theme: "colored"
//         });
//       }
//     };

//     window.onSensorAlert = handleAlert;
//     return () => { window.onSensorAlert = null; };
//   }, []);

//   return (
//     <div className="alert-container">
//       <h2>Recent Alerts</h2>
//       <div className="alert-grid">
//         {alerts.map(a => (
//           <div key={a.timestamp} className="alert-card">
//             <b>{a.sensorType.toUpperCase()}</b>
//             <span>{a.value}</span>
//             <small>{new Date(a.timestamp).toLocaleTimeString()}</small>
//           </div>
//         ))}
//       </div>
//       <ToastContainer />
//     </div>
//   );
// };

// export default AlertList;


import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import React, { useState, useEffect, useContext } from "react";
import "./AlertList.css";
import { SensorAlertContext } from "../../App";

const SENSOR_TYPES = ["temperature", "humidity", "pressure"];

const AlertList = () => {
  const alertsFromContext = useContext(SensorAlertContext);
  const [alerts, setAlerts] = useState([]);

  // Show toast sequentially as alerts arrive
  useEffect(() => {
    if (!alertsFromContext || alertsFromContext.length === 0) return;

    alertsFromContext.forEach(alert => {
      // Show toast immediately
      toast.error(`⚠️ ${alert.message}`, {
        position: "top-right",
        autoClose: 4000,
        theme: "dark",
      });

      // Add to state for recent alerts
      setAlerts(prev => [alert, ...prev].slice(0, 30)); // keep last 30 alerts overall
    });
  }, [alertsFromContext]);

  // Helper: get last 3 alerts per sensor type
const getLastAlerts = (type) => {
  const typeAlerts = alerts
    .filter(a => (a.sensorType?.value || "").toLowerCase() === type);

  // take only last 2, newest first
  return typeAlerts
    .slice(-2)
    .reverse();
};


  return (
    <div className="alert-container">
      <h2>Recent Alerts</h2>
      <div className="alert-columns">
        {SENSOR_TYPES.map(type => (
          <div key={type} className="alert-column">
            <h3>{type.toUpperCase()}</h3>
            {getLastAlerts(type).map(a => (
              <div key={a.id} className="alert-card">
                <span>{a.value}</span>
                <small>{new Date(a.triggeredAt).toLocaleTimeString()}</small>
              </div>
            ))}
          </div>
        ))}
      </div>
      <ToastContainer limit={1} /> {/* only 1 toast at a time */}
    </div>
  );
};

export default AlertList;
