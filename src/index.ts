import express, { Application, Request, Response } from "express";
import dotenv from "dotenv";

dotenv.config();

const app: Application = express();
const port = process.env.PORT || 3000;

app.get("/", (req: Request, res: Response) => {
  res.send("Hello, TypeScript Node.js Backend!");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
