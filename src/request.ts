import http from 'http';


export interface CustomRequest extends http.IncomingMessage {
    path: string;
    query: Record<string, string>;
    params: Record<string, string>;
    body: unknown;
}

export function customRequest(req: http.IncomingMessage): CustomRequest {
    const customReq = req as CustomRequest;

    const parsedUrl = new URL(req.url!, 'http://localhost');

    customReq.path = parsedUrl.pathname;
    customReq.query = Object.fromEntries(parsedUrl.searchParams);
    customReq.params = {};
    customReq.body = undefined;
    return customReq;
}