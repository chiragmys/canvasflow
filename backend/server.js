import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import { createServer } from "http"
import { Server } from "socket.io"

import Canvas from "./models/canvas.js"

const app = express()
const canvasUsers = {}

app.use(cors())
app.use(express.json())



mongoose.connect("mongodb://127.0.0.1:27017/canvasflow")
.then(()=>console.log("MongoDB Connected"))

const server = createServer(app)

const io = new Server(server,{
  cors:{origin:"*"}
})

io.on("connection", (socket) => {

socket.on("joinCanvas",async(canvasId)=>{

  socket.join(canvasId)
   // 🔥 GET EXISTING DRAWINGS FROM DB
  const canvas = await Canvas.findOne({ canvasId })

  if (canvas) {
    socket.emit("loadDrawings", canvas.drawings)
  }

  const room = io.sockets.adapter.rooms.get(canvasId)

  const count = room ? room.size : 0

  io.to(canvasId).emit("onlineUsers", count)

})

  socket.on("drawing", async (data) => {

    const { canvasId, action } = data;

    socket.to(canvasId).emit("drawing", {
      canvasId,
      action
    });

    await Canvas.findOneAndUpdate(
      { canvasId },
      { $push: { drawings: action } },
      { upsert: true }
    );

  });

  // ⭐ ADD CHAT HERE
  socket.on("chatMessage", (data) => {

    io.to(data.canvasId).emit("chatMessage", data);

  });

socket.on("disconnect",()=>{

  const rooms = [...socket.rooms]

  rooms.forEach(room=>{
    if(room !== socket.id){

      const users = io.sockets.adapter.rooms.get(room)
      const count = users ? users.size : 0

      io.to(room).emit("onlineUsers",count)
    }
  })

})
})





server.listen(5000,()=>{
  console.log("Server running on port 5000")
})



app.post("/joinCanvas", async (req, res) => {

  const { canvasId, password } = req.body

  const canvas = await Canvas.findOne({ canvasId })

  if (!canvas) {
    return res.status(404).json({ message: "Canvas not found" })
  }

  if (canvas.password !== password) {
    return res.status(401).json({ message: "Incorrect password" })
  }

  res.json({
    message: "Access granted",
    canvasId: canvas.canvasId,
    name: canvas.name
  })

})
app.get("/canvases/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const canvases = await Canvas.find({ userId });

    res.json(canvases);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch canvases" });
  }
});
app.get("/canvas/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // 🔥 IMPORTANT: use canvasId (not _id)
    const canvas = await Canvas.findOne({ canvasId: id });

    if (!canvas) {
      return res.status(404).json({ message: "Canvas not found" });
    }

    res.json({
      name: canvas.name
    });

  } catch (error) {
    console.error("Error fetching canvas:", error);
    res.status(500).json({ message: "Server error" });
  }
});


app.post("/createCanvas", async (req, res) => {
  try {
    const { name, password, userId } = req.body;

    console.log("CREATE BODY:", req.body); // 🔥 DEBUG

    // ✅ VALIDATION
    if (!userId) {
      return res.status(400).json({ message: "User not logged in" });
    }

    if (!name || !password) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const canvasId =
      "CNV" + Math.random().toString(36).substring(2, 7).toUpperCase();

    const canvas = new Canvas({
      canvasId,
      name,
      password,
      drawings: [],
      userId
    });

    await canvas.save();

    res.json({
      canvasId,
      name
    });

  } catch (error) {
    console.error("CREATE ERROR:", error);
    res.status(500).json({ message: "Failed to create canvas" });
  }
});