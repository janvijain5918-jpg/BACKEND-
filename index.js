// =====================
// Raja Mantri Chor Sipahi Backend
// =====================

const express = require("express");
const app = express();
const PORT = 4000;

app.use(express.json());

// In-memory storage for rooms
let rooms = {};
let roomIdCounter = 1;

// ---------------------
// Home route (test server)
app.get("/", (req, res) => {
  res.send("Raja Mantri Chor Sipahi Backend is running");
});

// ---------------------
// Create room
app.post("/room/create", (req, res) => {
  const roomId = roomIdCounter++;

  rooms[roomId] = {
    players: [],
    rolesAssigned: false,
    roles: {},
    scores: {}
  };

  res.json({
    message: "Room created successfully",
    roomId
  });
});

// ---------------------
// Join room
app.post("/room/join", (req, res) => {
  const { roomId, playerName } = req.body;

  // Check if room exists
  if (!rooms[roomId]) {
    return res.status(404).json({ message: "Room not found" });
  }

  // Check if room is full
  if (rooms[roomId].players.length >= 4) {
    return res.status(400).json({ message: "Room is full" });
  }

  const playerId = rooms[roomId].players.length + 1;

  rooms[roomId].players.push({
    playerId,
    name: playerName
  });

  res.json({
    message: "Player joined successfully",
    playerId
  });
});

// ---------------------
// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://127.0.0.1:${PORT}`);
});
// View players in a room
app.get("/room/players/:roomId", (req, res) => {
  const roomId = req.params.roomId;

  if (!rooms[roomId]) {
    return res.status(404).json({ message: "Room not found" });
  }

  res.json({
    players: rooms[roomId].players.map(p => ({ playerId: p.playerId, name: p.name }))
  });
});



