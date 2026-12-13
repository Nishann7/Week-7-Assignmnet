// Nishant Karki
// Loads configuration, connects to MongoDB, starts the HTTP server, and shuts down cleanly.
require("dotenv").config();

const app = require("./app");
const connectDatabase = require("./config/database");
const mongoose = require("mongoose");

const PORT = process.env.PORT || 5000;
let server;

async function startServer() {
  try {
    // Do not accept API traffic until the database connection is ready.
    await connectDatabase();
    server = app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Unable to start the application:", error.message);
    process.exit(1);
  }
}

// Close the HTTP server and database connection when the process is stopped.
async function shutdown(signal) {
  console.log(`${signal} received. Shutting down gracefully...`);
  if (server) {
    server.close(async () => {
      await mongoose.connection.close();
      process.exit(0);
    });
  } else {
    await mongoose.connection.close();
    process.exit(0);
  }
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

startServer();
