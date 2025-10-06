// import React from "react";
// import SensorChart from "../../components/sensorChart/SensorChart";
// import AlertList from "../../components/alertList/AlertList";
// import "./Dashboard.css";

// const Dashboard = () => {
// return (
//   <div className="app-container">
//     <header className="app-header">
//       <h1>📊 Sensor Monitoring Dashboard</h1>
//     </header>

//     <div className="grid-container">
//       <div className="grid-item">
//         <SensorChart sensorType="temperature" anomalyThreshold={43} />
//       </div>
//       <div className="grid-item">
//         <SensorChart sensorType="humidity" anomalyThreshold={20} />
//       </div>
//       <div className="grid-item">
//         <SensorChart sensorType="pressure" anomalyThreshold={1040} />
//       </div>
//       <div className="grid-item">
//         <AlertList />
//         <div className="aggregated-stats">
//           <h3>Aggregated Stats</h3>
//           <pre>{JSON.stringify(window.onStats ? window.onStats : {}, null, 2)}</pre>
//         </div>
//       </div>
//     </div>
//   </div>
// );

// };

// export default Dashboard;

import SensorChart from "../../components/sensorChart/SensorChart";
import AlertList from "../../components/alertList/AlertList";
import "./Dashboard.css";
import AggregateStats from "../../components/aggregateStats/AggregateStats";

const Dashboard = () => {


  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📊 Sensor Monitoring Dashboard</h1>
      </header>

      <div className="grid-container">
        <div className="grid-item">
          <SensorChart sensorType="temperature" anomalyThreshold={43} />
        </div>
        <div className="grid-item">
          <SensorChart sensorType="humidity" anomalyThreshold={20} />
        </div>
        <div className="grid-item">
          <SensorChart sensorType="pressure" anomalyThreshold={1040} />
        </div>
        <div className="grid-item">
          <AlertList />
          {/* <div className="aggregated-stats">
            <h3>Aggregated Stats</h3>
            <pre>{JSON.stringify(stats, null, 2)}</pre>
          </div> */}
          <AggregateStats />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
