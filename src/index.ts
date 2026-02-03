import express, { Application, Request, Response } from "express";
import dotenv from "dotenv";
import { Database } from "./database/Database";
import apiRouter from "./routes";

dotenv.config();

const app: Application = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use("/api", apiRouter);

async function bootstrap() {
  try {
    await Database.init();

    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error("Failed to initialize database:", error);
    process.exit(1);
  }
}

bootstrap();
