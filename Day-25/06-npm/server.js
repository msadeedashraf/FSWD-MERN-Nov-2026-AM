const http = require("node:http");

const server = http.createServer((req, res) => {
   // res.end("Welcome to my first Node.js server!");

    const students = [
    { id: 1, name: "Alex" },
    { id: 2, name: "Sarah" }
];

res.writeHead(200, {
    "Content-Type": "application/json"
});

res.end(JSON.stringify(students));




});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});