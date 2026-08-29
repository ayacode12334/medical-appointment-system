import dotenv from "dotenv";
import { errorHandler } from "./middlewares/errorHandler.middleware";
import doctorProfileRouter from "./routes/doctorProfile.router";
import scheduleRouter from "./routes/schedule.router";
import appointmentRouter from "./routes/appointment.router";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger";
dotenv.config();

import express from "express";
import connectDB from "./config/db";
import authRouter from "./routes/auth.router";

const app = express();

app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


const PORT = process.env.PORT || 3000;

connectDB();

app.use("/auth", authRouter);
app.use("/schedules", scheduleRouter);
app.use("/doctors", doctorProfileRouter);
app.use("/appointments", appointmentRouter);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Medical Appointment System API running on port ${PORT}`);
});

module.exports = app;