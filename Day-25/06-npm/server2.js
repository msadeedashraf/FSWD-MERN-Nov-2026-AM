const http = require("node:http");

const students = [
    { id: 1, name: "Alex" },
    { id: 2, name: "Sarah" }
];

const courses = [
    { id: 1, name: "Web Development" },
    { id: 2, name: "Data Science" }
];

const server = http.createServer((req, res) => {

    if (req.url === "/" && req.method === "GET") {

        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        res.end("College Management System");

    } else if (req.url === "/students" && req.method === "GET") {

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify(students));

    } else if (req.url === "/courses" && req.method === "GET") {

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify(courses));

    } else {

        res.writeHead(404, {
            "Content-Type": "text/plain"
        });

        res.end("Resource not found");
    }
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});