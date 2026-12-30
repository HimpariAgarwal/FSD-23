
const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {

    // GET /
    if (req.method === 'GET' && req.url === '/') {
        res.writeHead(200, {
            'Content-Type': 'text/plain',
            'Cache-Control': 'no-cache'
        });

        res.end('Hello! Welcome to Node.js HTTP Server.');
    }

    // GET /about
    else if (req.method === 'GET' && req.url === '/about') {
        res.writeHead(200, {
            'Content-Type': 'text/html',
            'Cache-Control': 'no-cache',
            'X-Custom-Header': 'Library Server'
        });

        res.end(`
            <html>
            <head>
                <title>About Page</title>
            </head>
            <body>
                <h1>About Node.js Server</h1>
                <p>This is a simple HTML response.</p>
                <p>Custom headers are implemented successfully.</p>
            </body>
            </html>
        `);
    }

    // GET /info
    else if (req.method === 'GET' && req.url === '/info') {
        res.writeHead(200, {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-cache'
        });

        res.end(JSON.stringify({
            server: 'Node.js HTTP Server',
            port: PORT,
            method: req.method,
            url: req.url,
            status: 200
        }));
    }

    // 404 Not Found
    else {
        res.writeHead(404, {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-cache'
        });

        res.end(JSON.stringify({
            error: '404 Not Found',
            message: 'Requested URL does not exist'
        }));
    }

});

// Start server
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Port: ${PORT}`);
});
