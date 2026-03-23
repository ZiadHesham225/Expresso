import type { Handler } from "../types/handler.type.js";

export function json(): Handler {
  return (req, res, next) => {
    const contentType = req.headers['content-type'];
    if (!contentType?.includes('application/json')) {
        next?.();
        return;
    }
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => {
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf-8');
        req.body = JSON.parse(raw);
      } catch {
        res.statusCode = 400;
        res.end('Invalid JSON');
        return;
      }
      next?.();
    });
    req.on('error', () => {
      res.statusCode = 500;
      res.end('Internal Server Error');
    });
  };
}