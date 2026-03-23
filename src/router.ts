import type { CustomRequest } from './request.js';
import type { CustomResponse } from './response.js';
import type {Handler} from './types/handler.type.ts'
import type {Route} from './types/route.type.ts'

function pathToRegex(path: string): RegExp {
  const pattern = path
    .replace(/\//g, '\\/')
    .replace(/:\w+/g, '([^\\/]+)');
  return new RegExp(`^${pattern}$`);
}

function getParamNames(path: string): string[] {
  const matches = path.match(/:(\w+)/g) ?? [];
  return matches.map(param => param.slice(1));
}

export class Router {
  private routes: Route[] = [];

  get(path: string, handler: Handler): void {
    this.routes.push({ method: 'GET', path, handler });
  }

  post(path: string, handler: Handler): void {
    this.routes.push({ method: 'POST', path, handler });
  }

  put(path: string, handler: Handler): void {
    this.routes.push({ method: 'PUT', path, handler });
  }

  delete(path: string, handler: Handler): void {
    this.routes.push({ method: 'DELETE', path, handler });
  }

  match(req: CustomRequest, res: CustomResponse): void {
    for (const route of this.routes) {
      if (req.method !== route.method) continue;
      const regex = pathToRegex(route.path);
      const match = req.path.match(regex);
      if (match) {
        const values = match.slice(1);
        const names = getParamNames(route.path);

        names.forEach((name, i) => {
          req.params[name] = values[i]!;
        });
        route.handler(req, res);
        return;
      }
    }
    res.statusCode = 404;
    res.end('Not Found');
  }
}