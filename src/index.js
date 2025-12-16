import "dotenv/config";
import connectDatabase from "./db/connectDatabase.js";
import startServer from "./server.js";

const bootstrap = async () => {
  try {
    await connectDatabase();
    startServer();
  } catch (error) {
    console.error("Application failed to start", error);
    process.exit(1);
  }
};

bootstrap();


