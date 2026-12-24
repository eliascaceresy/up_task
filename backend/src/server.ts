import express from "express";
import projectRoutes from "./routes/projectRoutes";

const app = express();

app.use("/api/projects", projectRoutes);

export default app;
