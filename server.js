import { createServer } from "http";
import { get } from "https";
import { readFile } from "fs";
import { join, extname } from "path";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

const rssLatestURL = "https://www.dr.dk/nyheder/service/feeds/senestenyt";
const rssScienceURL = "https://www.dr.dk/nyheder/service/feeds/viden";
const rssTV2URL = "https://feeds.services.tv2.dk/api/feeds/nyheder/rss";

function fetchRSS(res, url) {
    get(url, (response) => {
        let data = "";
        response.on("data", (chunk) => {
            data += chunk;
        });
        response.on("end", () => {
            res.writeHead(200, { "Content-Type": "application/xml" });
            res.end(data);
        });
    }).on("error", (err) => {
        console.error(err);
        res.writeHead(500);
        res.end("Something went wrong!");
    });
}

function serveFile(filePath, res) {
    readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404);
            res.end("404 - Not Found");
        } else {
            res.writeHead(200, { "Content-Type": getContentType(filePath) });
            res.end(data);
        }
    });
}

function getContentType(filePath) {
    const ext = extname(filePath).toLowerCase();
    switch (ext) {
        case ".html":
            return "text/html";
        case ".css":
            return "text/css";
        case ".js":
            return "application/javascript";
        case ".json":
            return "application/json";
        case ".png":
            return "image/png";
        case ".jpg":
        case ".jpeg":
            return "image/jpeg";
        case ".gif":
            return "image/gif";
        case ".ico":
            return "image/x-icon";
        default:
            return "application/octet-stream";
    }
}

const server = createServer();

server.on("request", (req, res) => {
    if (req.url === "/news") {
        fetchRSS(res, rssLatestURL);
    } else if (req.url === "/news/science") {
        fetchRSS(res, rssScienceURL);
    } else if (req.url === "/news/tv2") {
        fetchRSS(res, rssTV2URL);
    } else {
        // Serve files from public folder
        const filePath = join(
            __dirname,
            "public",
            req.url === "/" ? "index.html" : req.url
        );
        serveFile(filePath, res);
    }
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
