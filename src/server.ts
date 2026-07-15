import dotenv from "dotenv";
import app from "./app";
import { testConnection } from "./db/pool";
import { connectRedis, disconnectRedis } from "./redis/client";

dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await testConnection();

    await connectRedis();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

process.on("SIGINT", async () => {
  await disconnectRedis();
  process.exit(0);
});

// SIGINT is the “interrupt” signal. It is how the operating system tells a running process, “stop what you’re doing because the user asked to interrupt it.”
// In practice, it usually happens when you press Ctrl+C in a terminal. The terminal sends SIGINT to the foreground process, and Node.js can listen for it with 
// process.on("SIGINT", ...), like in src/server.ts.

startServer();
