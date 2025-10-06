# Sensor Monitoring Dashboard (POC)

This project is a Proof-of-Concept (POC) for a real-time sensor monitoring dashboard using React and SignalR. It visualizes live sensor data, displays aggregated statistics, and shows alerts for anomalies.

## Features

- **Live Charts:** Real-time line charts for temperature, humidity, and pressure sensors.
- **Aggregated Stats:** Displays average, min, max, and count for each sensor type.
- **Alert Notifications:** Shows recent sensor alerts and displays toast notifications for anomalies.
- **SignalR Integration:** Connects to a backend SignalR hub for streaming sensor data, stats, and alerts.

## Tech Stack

- **Frontend:** React (with Context API)
- **Charts:** [react-chartjs-2](https://github.com/reactchartjs/react-chartjs-2) & [Chart.js](https://www.chartjs.org/)
- **Notifications:** [react-toastify](https://fkhadra.github.io/react-toastify/)
- **Real-time Communication:** [SignalR](https://learn.microsoft.com/en-us/aspnet/core/signalr/introduction)
- **Styling:** CSS

## Project Structure

```
src/
  ├── App.js
  ├── components/
  │     ├── aggregateStats/
  │     │     └── AggregateStats.jsx
  │     ├── alertList/
  │     │     └── AlertList.jsx
  │     └── sensorChart/
  │           └── SensorChart.jsx
  ├── pages/
  │     └── dashboard/
  │           └── Dashboard.js
  ├── services/
  │     └── signalRService.js
  └── App.css
```

## Getting Started

### Prerequisites

- Node.js (v16+ recommended)
- Backend SignalR hub running (see `.withUrl()` in `signalRService.js` for endpoint)

### Installation

1. **Install dependencies:**
   ```
   npm install
   ```

2. **Start the frontend:**
   ```
   npm start
   ```

3. **Ensure the backend SignalR hub is running and accessible at the URL specified in `signalRService.js`.**

## Usage

- Open [http://localhost:3000](http://localhost:3000) in your browser.
- View live sensor charts, aggregated stats, and recent alerts.
- Alerts will pop up as toast notifications for anomalies.

## Customization

- **Sensor Types:** Add or modify sensor types in the UI by updating the relevant components.
- **SignalR Endpoint:** Change the backend URL in `src/services/signalRService.js` as needed.
- **Styling:** Customize CSS files for your own look and feel.

## License

This project is for demonstration and POC purposes.

---

**Contact:**  
For questions or feedback, please reach out to the project maintainer.