import { env } from '../config/env.js';
import { AppError } from '../errors/AppError.js';
import { AppErrorDescription } from '../errors/AppErrorDescription.js';
import * as articlesService from '../services/articlesService.js';
export function list(req, res, next) {
    try {
        // req.query always arrives as text: the controller converts it.
        let page = Number(req.query.page ?? 1);
        let limit = Number(req.query.limit ?? 20);
        // Los parámetros de consulta llegan como texto: solo '1' activa el filtro.
        const sinDescripcion = req.query.sinDescripcion === '1';
        if (page === undefined) {
            page = 1;
        }
        if (limit === undefined) {
            limit = 20;
        }
        res.json(articlesService.list(page, limit, sinDescripcion));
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
            throw new AppErrorDescription(400, 'Description must not contain ERROR', 'INVALID_DESCRIPTION');
        }
        let articleDescription = description;
        ;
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