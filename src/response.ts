import http from "http";

export interface CustomResponse extends http.ServerResponse {
    status(code: number): this;
    json(obj: unknown): void;
    send(data: unknown): void;
    sendStatus(code: number): void;
    set(field: string, value: string): this;
    set(field: Record<string, string>): this;
    redirect(url: string): void;
    redirect(status: number, url: string): void;
}

export function customResponse(res: http.ServerResponse): CustomResponse {
    const customRes = res as CustomResponse;
    customRes.status = function (code: number): CustomResponse {
        this.statusCode = code;
        return this;
    };
    customRes.json = function (obj: unknown): void {
        this.setHeader('Content-Type', 'application/json');
        this.end(JSON.stringify(obj));
    };
    customRes.send = function (data: unknown): void {
        if (Buffer.isBuffer(data)) {
            this.setHeader("Content-Type", "application/octet-stream");
            this.end(data);
        }
        else if (typeof data === "object" && data !== null) {
            this.json(data);
        }
        else {
            this.setHeader("Content-Type", "text/html");
            this.end(String(data));
        }
    };
    customRes.sendStatus = function (code: number): void {
        const message = http.STATUS_CODES[code] ?? String(code);
        this.statusCode = code;
        this.setHeader('Content-Type', 'text/plain');
        this.end(message);
    };
    customRes.set = function (field: string | Record<string, string>, value?: string): CustomResponse {
        if (typeof field === "object") {
            for (const [key, val] of Object.entries(field)) {
                this.setHeader(key, val);
            }
        }
        else {
            this.setHeader(field, value!);
        }
        return this;
    };
    customRes.redirect = function (statusOrUrl: number | string, url?: string): void {
        let statusCode = 302;
        let location: string;
        if (typeof statusOrUrl === "number") {
            statusCode = statusOrUrl;
            location = url!;
        } else {
            location = statusOrUrl;
        }
        this.statusCode = statusCode;
        this.setHeader("Location", location);
        this.end();
    };
    return customRes;
}
