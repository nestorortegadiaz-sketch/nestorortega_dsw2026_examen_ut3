import { env } from '../config/env.js';
import type { Request, Response, NextFunction } from 'express';


export function MANTENIMIENTO(req: Request, res: Response,next: NextFunction): void {
  if (env.MANTENIMIENTO === 1) {
  res.status(503).json({
    error: 'MAINTENANCE',
    message: `Service temporarily unavailable`,
  });
  }
  next();
}