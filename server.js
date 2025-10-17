import http from "http";
import moment from "moment";

const PORT = 2000;

const server = http.createServer((req, res) => {
  // Routing
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to My First Node.js Server");
  } else if (req.url === "/about") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("About Page");
  } else if (req.url === "/contact") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Contact Page");
  } else if (req.url === "/time") {
    const currentTime = moment().format("YYYY-MM-DD HH:mm:ss");
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(`Current Date & Time: ${currentTime}`);
  } else if (req.url === "/api") {
    const data = {
      name: "Pavithra",
      course: "Fullstack JavaScript",
      status: "Learning Node.js",
    };
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data, null, 2));
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 Page Not Found");
  }
});

// Start server
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
