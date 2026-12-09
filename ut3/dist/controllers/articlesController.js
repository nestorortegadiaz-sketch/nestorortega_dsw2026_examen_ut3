import { env } from '../config/env.js';
import { AppError } from '../errors/AppError.js';
import { AppErrorDescription } from '../errors/AppErrorDescription.js';
import * as articlesService from '../services/articlesService.js';
import { AppErrorTitle } from '../errors/AppErrorTitle.js';
export function list(req, res, next) {
    try {
        // req.query always arrives as text: the controller converts it.
        const page = Number(req.query.page ?? 1);
        const limit = Number(req.query.limit ?? 20);
        // Comprobamos si esta activado el filtro sinDescripcion
        const sinDescripcion = req.query.sinDescripcion === '1';
        // Recogemos el titulo si se ha enviado
        const titulo = typeof req.query.titulo === 'string' ? req.query.titulo.trim() : '';
        // Llamamos al servicio con los filtros
        res.json(articlesService.list(page, limit, sinDescripcion, titulo));
    }
    catch (err) {
        next(err);
    }
}
export function getById(req, res, next) {
    try {
        const article = articlesService.getById(String(req.params.articleId));
        if (!article) {
            throw new AppError(404, `Article with id '${req.params.articleId}' not found`, 'NOT_FOUND');
        }
        res.json({ data: article });
    }
    catch (err) {
        next(err);
    }
}
export function create(req, res, next) {
    if (env.DEPURACION === 1) {
        console.log('[4] articlesController.create', req.requestId);
    }
    try {
        const { title, description } = req.body;
        if (!title || typeof title !== 'string') {
            throw new AppError(400, 'Missing required field: title', 'BAD_REQUEST');
        }
        // Solo rechazamos la cadena exacta "ERROR", antes de guardar el artículo.
        if (description === 'ERROR') {
            throw new AppErrorDescription(400, 'Title must not contain ERROR', 'INVALID_TITLE');
        }
        if (title === "PROHIBIDO") {
            throw new AppErrorTitle(400, 'Description must not contain PROHIBIDO', 'INVALID_DESCRIPTION');
        }
        let articleDescription = description;
        // El valor predeterminado se aplica si el campo falta o es una cadena vacía.
        if (description === undefined || description === '') {
            articleDescription = 'Sin descripción';
        }
        const article = articlesService.create(title.trim(), articleDescription);
        if (env.DEPURACION === 1) {
            console.log('[5] Respuesta preparada: 201', req.requestId, { data: article });
        }
        res.status(201).json({ data: article });
    }
    catch (err) {
        next(err);
    }
}
export function update(req, res, next) {
    try {
        const { title, description } = req.body;
        const article = articlesService.update(String(req.params.articleId), { title, description });
        if (!article) {
            throw new AppError(404, `Article with id '${req.params.articleId}' not found`, 'NOT_FOUND');
        }
        res.json({ data: article });
    }
    catch (err) {
        next(err);
    }
}
//# sourceMappingURL=articlesController.js.map