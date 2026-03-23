import http from 'http';
import { Router } from "./router.js";
import type { Handler } from "./types/handler.type.js";
import { customRequest, type CustomRequest } from './request.js';
import { customResponse, type CustomResponse } from './response.js';

export class Application {
    private router: Router = new Router();
    private middleware: Handler[] = [];

    use(fn: Handler): void {
        this.middleware.push(fn);
    }
    get(path: string, handler: Handler): void {
        this.router.get(path, handler);
    }
    post(path: string, handler: Handler): void {
        this.router.post(path, handler);
    }
    put(path: string, handler: Handler): void {
        this.router.put(path, handler);
    }
    delete(path: string, handler: Handler): void {
        this.router.delete(path, handler);
    }
    listen(port: number, cb: () => void): void {
        const server = http.createServer((req, res) => {
            this.handle(req, res);
        });
        server.listen(port, cb);
    }
    private handle(req: http.IncomingMessage, res: http.ServerResponse): void {
        const customReq = customRequest(req);
        const customRes = customResponse(res);
        const stack: Handler[] = [...this.middleware, (req: CustomRequest, res: CustomResponse) => this.router.match(req, res)]
        let i = 0;
        const next = () => {
            const fn = stack[i++];
            if(fn) fn(customReq, customRes, next);
        }
        next();
    }
}