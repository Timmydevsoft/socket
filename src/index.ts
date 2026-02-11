require('module-alias/register');
import express from "express"
import dotenv from "dotenv"
import paymentRoute from "./route/payment.route";
import cookieParser from "cookie-parser"
import authRouter from "./module/auth/auth.route";
import { dbConnect } from "./module/config/db";
import chatRouter from "./module/chat/chat.route";
import http from 'http'
import {Server} from "socket.io"
import callRouter from "./module/call/call.route";
import cors from "cors"
import { Socket } from "dgram";

declare global {
  namespace Express {
    interface Request {
      id: string;
      auth0Id: string;
    }
  }
}

// import paymentRoute from "./route/payment.route";

dotenv.config()
const app = express()

const server = http.createServer(app)

const users = new Map<string, string>();

const io = new Server(server, {
  cors:{
    origin: "*",
    methods: ["GET", "POST", "PATCH", "PUT"]
  }
})

// Socket Logic
io.on("connection", (socket) => {
  console.log("Connected:", socket.id);

  // 1. Identify Drivers
  socket.on("register-as-driver", (driverId) => {
    socket.join("ambulance-drivers");
    console.log(`Driver ${driverId} is ready for calls`);
  });

  // 2. Listen for Patient calling
  socket.on("patient-calling-ambulance", (data) => {
    // data: { roomId: string, patientName: string, patientId: string }
    console.log("New emergency call created:", data.roomId);

    console.log("data: ", data)
    
    // Broadcast to all drivers
    io.to("ambulance-drivers").emit("incoming-ambulance-call", data);
  });

  // 3. Listen for Driver picking up
  socket.on("driver-accepted-call", (data) => {
    // data: { roomId: string, driverId: string }
    // // Notify the room that the driver is joining
    io.emit(`call-accepted-${data.roomId}`, data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});





const port = process.env.PORT || 3400
dbConnect()
app.use(cors())
app.use(express.json())
app.use(cookieParser())


app.use("/health", (req, res)=>{
  return res.status(200).json({message: "Health is good"})
})

app.use("/api/v1", paymentRoute)
app.use("/api/v1/auth", authRouter)
app.use("/api/v1/chat", chatRouter)

app.use("/api/v1/call", callRouter)

server.listen(port, () => {
  console.log("Server & Sockets running on port: ", port);
});