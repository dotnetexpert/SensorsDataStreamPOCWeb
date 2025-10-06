// import * as signalR from "@microsoft/signalr";

// const connection = new signalR.HubConnectionBuilder()
//     .withUrl("https://localhost:7243/sensorHub") // Backend hub URL
//     .withAutomaticReconnect()
//     .build();

// let isConnected = false;

// export const startConnection = (onReading, onStats, onAlert) => {
//     if (!isConnected && connection.state === "Disconnected") {
//         connection.start()
//             .then(() => {
//                 console.log("✅ SignalR Connected");
//                 isConnected = true;
//             })
//             .catch(err => console.error("SignalR connection error:", err));
//     }

//     // Remove previous handlers to avoid duplicates
//     connection.off("ReceiveReading");
//     connection.off("ReceiveStats");
//     connection.off("ReceiveAlert");

//     // Register handlers
//     // connection.on("ReceiveReading", onReading);
//     connection.on("ReceiveBatch", batch => {
//         batch.forEach(reading => {
//           onReading(reading);
//         });
//       });
      
//     connection.on("ReceiveStats", onStats);
//     connection.on("ReceiveAlert", onAlert);
// };

// export default connection;


import * as signalR from "@microsoft/signalr";

const connection = new signalR.HubConnectionBuilder()
  .withUrl("https://localhost:65296/sensorHub") // Backend hub URL
  .withAutomaticReconnect()
  .build();

let isConnected = false;

/**
 * Start SignalR connection and register event handlers
 * @param {(reading: object) => void} onReading
 * @param {(stats: object) => void} onStats
 * @param {(alert: object) => void} onAlert
 */
export const startConnection = (onReading, onStats, onAlert) => {
  // Start connection if not connected
  if (!isConnected && connection.state === signalR.HubConnectionState.Disconnected) {
    connection.start()
      .then(() => {
        console.log("SignalR Connected");
        isConnected = true;
      })
      .catch(err => console.error("SignalR connection error:", err));
  }

  // Remove previous handlers to avoid duplicates
  connection.off("ReceiveBatch");
  connection.off("ReceiveStats");
  connection.off("ReceiveAlert");

  // Register handlers
  connection.on("ReceiveBatch", (batch) => {
    batch.forEach((reading) => onReading(reading));
  });

  connection.on("ReceiveStats", onStats);
  connection.on("ReceiveAlert", onAlert);
};

export default connection;
