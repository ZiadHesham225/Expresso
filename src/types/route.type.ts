import type { Handler } from "./handler.type.js";
import type { Method } from "./method.type.js";

export type Route = {
  method: Method;
  path: string;
  handler: Handler;
}