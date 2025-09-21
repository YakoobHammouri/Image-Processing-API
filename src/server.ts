/* eslint-disable @typescript-eslint/no-unused-vars */

import express, { Request, Response, NextFunction } from "express";

const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json());
app.use(express.urlencoded());

// App Routes

// 404 middleware
app.use((req: Request, res: Response, next: NextFunction) => {
  res.status(404).send("Not Found");
});

// Error handling middleware
// eslint-disable @typescript-eslint/no-unused-vars */
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error("Error occurred:", {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    timestamp: new Date().toISOString(),
  });

  res.status(500).send("Something broke!");
});

app.listen(PORT, () => {
  console.log("Server is running on port 3000");
});
