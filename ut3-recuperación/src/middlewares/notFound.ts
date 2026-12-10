import type { Request, Response } from 'express';
import { AppError } from '../errors/AppError.js';

export function notFound(req: Request, res: Response,): void {
  
    console.log('[notFound]', req.requestId, req.method, req.path);
 
      throw new AppError(
        404,
        'NOT_FOUND',
        'Mensaje: Route not found:${req.method} ${req.path} ',
      );
    }
  
