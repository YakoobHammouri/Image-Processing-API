import express, { NextFunction } from "express";

const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json());
app.use(express.urlencoded());

// 404 middleware
app.use((req: express.Request, res: express.Response, next: express.NextFunction) => {
  res.status(404).send("Not Found");
});

// Error handling middleware
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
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
