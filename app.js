const express = require('express')
const app = express();

//socket io setup
const socketio = require('socket.io')
const http = require('http')
const path = require("path")
const server = http.createServer(app)
const io = socketio(server)

app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")))

app.get("/",(req,res) => {
    res.render("index")
})

io.on("connection", function(socket){
    socket.on("send-location", function(data){
        io.emit("receive-location",{id:socket.id, ...data});
    });

    socket.on("disconnect", function(){
        io.emit("user-disconnected", socket.id)
    })

    console.log("connected");
})

server.listen(3000,() => {
    console.log("server running on port 3000")
})