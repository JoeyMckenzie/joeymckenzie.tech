// Serves Backlog.md's web board through an Amp portal. The board only answers requests whose Host is a loopback
// name and whose Origin matches it over http, so it rejects the portal's https hostname. This starts the board on
// BACKLOG_PORT and proxies $PORT to it, rewriting Host and Origin only when they are the portal's own ($PUBLIC_URL).
// Other hosts and cross-site origins reach the board unchanged, and it still rejects them.
import { spawn } from 'node:child_process';
import { request, createServer, type IncomingHttpHeaders } from 'node:http';
import { connect } from 'node:net';

const port = Number(process.env.PORT);
const portal = new URL(process.env.PUBLIC_URL ?? '');
const target = { host: '127.0.0.1', port: Number(process.env.BACKLOG_PORT ?? port + 1) };
const targetHost = `${target.host}:${target.port}`;

const board = spawn('backlog', ['browser', '--host', target.host, '--port', String(target.port), '--no-open'], {
    stdio: 'inherit',
});
board.on('exit', (code) => process.exit(code ?? 1));
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
    process.on(signal, () => board.kill(signal));
}

function rewrite(headers: IncomingHttpHeaders): IncomingHttpHeaders {
    if (headers.host !== portal.host) return headers;
    return {
        ...headers,
        host: targetHost,
        ...(headers.origin === portal.origin && { origin: `http://${targetHost}` }),
    };
}

const server = createServer((req, res) => {
    const upstream = request(
        { ...target, method: req.method, path: req.url, headers: rewrite(req.headers) },
        (response) => {
            res.writeHead(response.statusCode ?? 502, response.headers);
            response.pipe(res);
        },
    );
    upstream.on('error', () => res.writeHead(502).end('Backlog board is not running yet'));
    req.pipe(upstream);
});

// The board pushes task changes over a WebSocket, so forward upgrades as raw sockets after rewriting the request.
server.on('upgrade', (req, socket, head) => {
    const upstream = connect(target.port, target.host, () => {
        const headers = Object.entries(rewrite(req.headers)).flatMap(([name, value]) =>
            [value ?? []].flat().map((v) => `${name}: ${v}\r\n`),
        );
        upstream.write(`${req.method} ${req.url} HTTP/1.1\r\n${headers.join('')}\r\n`);
        upstream.write(head);
        upstream.pipe(socket).pipe(upstream);
    });
    upstream.on('error', () => socket.destroy());
    socket.on('error', () => upstream.destroy());
});

server.listen(port, '127.0.0.1');
