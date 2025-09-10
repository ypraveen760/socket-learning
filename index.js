const http = require("http");
const express = require("express");
const app = express();
const path = require("path");
const { Server } = require("socket.io");

const server = http.createServer(app);
const io = new Server(server);

//socket io connection
io.on("connection", (socket) => {
  socket.on("message", (msg) => {
    console.log("new connection", msg);
    io.emit("message",msg)
  });
  console.log("new connection",socket.id)
});

app.use(express.static(path.join(__dirname, "public")));
app.get("/", (req, res) => {
  return res.sendFile(path.join(__dirname, "public", "index.html"));
});

server.listen(9000, () => console.log("server started at 9000 port"));
