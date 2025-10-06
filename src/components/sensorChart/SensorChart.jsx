// import { useState, useEffect } from "react";
// import { Line } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   LineElement,
//   PointElement,
//   LinearScale,
//   TimeScale,
//   Title,
//   Tooltip,
//   Legend,
//   CategoryScale
// } from "chart.js";
// import 'chartjs-adapter-luxon';

// ChartJS.register(
//   LineElement,
//   PointElement,
//   LinearScale,
//   TimeScale,
//   CategoryScale,
//   Title,
//   Tooltip,
//   Legend
// );

// const SensorChart = ({ sensorType, anomalyThreshold }) => {
//   const [dataPoints, setDataPoints] = useState([]);
//   const [borderColor, setBorderColor] = useState([]);

//   useEffect(() => {
//     // handler for this chart
//     const handleReading = (reading) => {
//       if (reading.sensorType.toLowerCase() === sensorType.toLowerCase()) {
//         setDataPoints(prev => {
//           const newPoints = [...prev, { x: new Date(reading.timestamp), y: Number(reading.value) }];
//           return newPoints.slice(-200); // last 200 points
//         });
//       }
//     };
//     switch (sensorType) {
//   case 'temperature':
//     setBorderColor('#FF5722'); // 🔴 Orange-Red
//     break;
//   case 'humidity':
//     setBorderColor('#2196F3'); // 🔵 Blue
//     break;
//   case 'pressure':
//     setBorderColor('#9E9E9E'); // 🟣 Purple
//     break;
//   default:
//     setBorderColor('#9E9E9E'); // ⚪ Gray (fallback)
//     break;
// }
//     // setup global listeners array if not exists
//     window.sensorListeners = window.sensorListeners || [];
//     window.sensorListeners.push(handleReading);

//     // global callback called by backend batch updates
//     window.onSensorReading = (reading) => {
//       window.sensorListeners.forEach(fn => fn(reading));
//     };

//     // cleanup on unmount
//     return () => {
//       window.sensorListeners = window.sensorListeners.filter(fn => fn !== handleReading);
//     };
//   }, [sensorType]);

//   const data = {
//     datasets: [{
//       label: sensorType.toUpperCase(),
//       data: dataPoints,
//       borderColor: borderColor,
//       borderWidth: 2,
//       segment: {
//         // borderColor: ctx => {
//         //   const p0 = Number(ctx.p0?.y ?? 0);
//         //   const p1 = Number(ctx.p1?.y ?? 0);
//         //   return (p0 > anomalyThreshold || p1 > anomalyThreshold) ? 'red' : 'rgb(75,192,192)';
//         borderColor: borderColor
//       },
//       fill: false,
//     }]
//   };

//   const options = {
//     animation: { duration: 0 },
//     responsive: true,
//     plugins: { legend: { display: true, labels: {color: 'white'} } },
//     scales: {
//       x: {
//         type: 'time', time: { tooltipFormat: 'HH:mm:ss' }, ticks: {
//           color: 'white'
//         }
//       },
//       y: {
//         beginAtZero: false, ticks: {
//           color: 'white'
//         }
//       }
//     }
//   };

//   return <Line data={data} options={options} />;
// };

// export default SensorChart;


import { useState, useEffect, useContext } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  TimeScale,
  Title,
  Tooltip,
  Legend,
  CategoryScale
} from "chart.js";
import 'chartjs-adapter-luxon';
import { SensorReadingContext } from "../../App"; // import context

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  TimeScale,
  CategoryScale,
  Title,
  Tooltip,
  Legend
);

const SensorChart = ({ sensorType, anomalyThreshold }) => {
  const readings = useContext(SensorReadingContext); // get live readings
  const [dataPoints, setDataPoints] = useState([]);
  const [borderColor, setBorderColor] = useState("#9E9E9E"); // default gray

  // Update border color based on sensor type
  useEffect(() => {
    switch (sensorType.toLowerCase()) {
      case 'temperature':
        setBorderColor('#FF5722'); // 🔴 Orange-Red
        break;
      case 'humidity':
        setBorderColor('#2196F3'); // 🔵 Blue
        break;
      case 'pressure':
        setBorderColor('#9E9E9E'); // 🟣 Purple
        break;
      default:
        setBorderColor('#9E9E9E'); // ⚪ Gray (fallback)
    }
  }, [sensorType]);

  // Update chart data whenever readings change
  useEffect(() => {
    const filtered = readings
      .filter(r => r.sensorType.toLowerCase() === sensorType.toLowerCase())
      .map(r => ({ x: new Date(r.timestamp), y: Number(r.value) }));

    setDataPoints(filtered.slice(-200)); // keep last 200 points
  }, [readings, sensorType]);

  const data = {
    datasets: [{
      label: sensorType.toUpperCase(),
      data: dataPoints,
      borderColor: borderColor,
      borderWidth: 2,
      segment: {
        borderColor: borderColor
      },
      fill: false,
    }]
  };

  const options = {
    animation: { duration: 0 },
    responsive: true,
    plugins: { legend: { display: true, labels: { color: 'white' } } },
    scales: {
      x: { type: 'time', time: { tooltipFormat: 'HH:mm:ss' }, ticks: { color: 'white' } },
      y: { beginAtZero: false, ticks: { color: 'white' } }
    }
  };

  return <Line data={data} options={options} />;
};

export default SensorChart;
