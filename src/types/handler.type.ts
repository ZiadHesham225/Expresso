import type { CustomRequest } from "../request.ts";
import type { CustomResponse } from "../response.ts";


export type Handler = (req: CustomRequest, res: CustomResponse, next?: () => void) => void;