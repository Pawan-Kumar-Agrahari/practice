import express from "express";
import cors from "cors";
import { errorHandler } from "./middlewares/error.middleware.js";

// Route & utility imports
import patientRouter from "./routes/patient.routes.js";
import healthcheckRouter from "./routes/healthcheck.routes.js";
import swaggerUi from "swagger-ui-express";
import fs from "fs";

const swaggerDocument = JSON.parse(fs.readFileSync(new URL("../swagger-output.json", import.meta.url)));

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN || "*",
    credentials: true
}));

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));

// Route declarations
app.use("/api/v1/healthcheck", healthcheckRouter);
app.use("/api/v1/patients", patientRouter);

// Swagger Documentation Route
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Global Error Handler acts as the last middleware
app.use(errorHandler);

export { app };
