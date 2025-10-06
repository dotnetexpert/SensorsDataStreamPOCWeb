import { useContext } from "react";
import { SensorStatsContext } from "../../App";
import "./AggregateStats.css";

const AggregateStats = () => {
  const stats = useContext(SensorStatsContext);

  if (!stats) {
    return <p>Loading stats...</p>;
  }

  const { temperature, humidity, pressure } = stats;

  return (
    <div className="aggregate-stats-container">
      {/* Temperature Card */}
      <div className="stat-card temp-card">
        <h4>TEMPERATURE</h4>
        <div className="stat-values">
          <div><span className="label">Avg:</span> <span className="value">{temperature?.average}</span></div>
          <div><span className="label">min:</span> <span className="value">{temperature?.min}</span></div>
          <div><span className="label">max:</span> <span className="value">{temperature?.max}</span></div>
          <div><span className="label">count:</span> <span className="value">{temperature?.count}</span></div>
        </div>
      </div>

      {/* Humidity Card */}
      <div className="stat-card humidity-card">
        <h4>HUMIDITY</h4>
        <div className="stat-values">
          <div><span className="label">Avg:</span> <span className="value">{humidity?.average}</span></div>
          <div><span className="label">min:</span> <span className="value">{humidity?.min}</span></div>
          <div><span className="label">max:</span> <span className="value">{humidity?.max}</span></div>
          <div><span className="label">count:</span> <span className="value">{humidity?.count}</span></div>
        </div>
      </div>

      {/* Pressure Card */}
      <div className="stat-card pressure-card">
        <h4>PRESSURE</h4>
        <div className="stat-values">
          <div><span className="label">Avg:</span> <span className="value">{pressure?.average}</span></div>
          <div><span className="label">min:</span> <span className="value">{pressure?.min}</span></div>
          <div><span className="label">max:</span> <span className="value">{pressure?.max}</span></div>
          <div><span className="label">count:</span> <span className="value">{pressure?.count}</span></div>
        </div>
      </div>
    </div>
  );
};

export default AggregateStats;
