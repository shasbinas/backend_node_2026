import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import connectDataBase from "./config/db.js";
import userRoutes from "./routes/userRoutes.js"
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

