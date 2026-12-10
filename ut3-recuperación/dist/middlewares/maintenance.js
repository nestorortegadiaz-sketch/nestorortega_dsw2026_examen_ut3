import { env } from '../config/env.js';
export function MANTENIMIENTO(req, res, next) {
    if (env.MANTENIMIENTO === 1) {
        res.status(503).json({
            error: 'MAINTENANCE',
            message: `Service temporarily unavailable`,
        });
    }
    next();
}
//# sourceMappingURL=maintenance.js.map