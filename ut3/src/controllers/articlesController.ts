import { env } from '../config/env.js';
// Controllers layer: reads req, checks the input by hand, calls the service
// and answers. Errors are thrown as AppError and handed to the central
// errorHandler with next(err).

import type { NextFunction, Request, Response } from 'express';

import { AppError } from '../errors/AppError.js';
import { AppErrorDescription } from '../errors/AppErrorDescription.js';
import * as articlesService from '../services/articlesService.js';
import { AppErrorTitle } from '../errors/AppErrorTitle.js';

export function list(req: Request, res: Response, next: NextFunction): void {
  try {
    // req.query always arrives as text: the controller converts it.
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 20);
    // Comprobamos si esta activado el filtro sinDescripcion
    const sinDescripcion = req.query.sinDescripcion === '1';
    // Recogemos el titulo si se ha enviado
    const titulo = typeof req.query.titulo === 'string'? req.query.titulo.trim() : '';
    // Llamamos al servicio con los filtros
    res.json(articlesService.list(page, limit, sinDescripcion, titulo));
  } catch (err) {
    next(err);
  }
}

export function getById(req: Request, res: Response, next: NextFunction): void {
  try {
    const article = articlesService.getById(String(req.params.articleId));
    if (!article) {
      throw new AppError(404, `Article with id '${req.params.articleId}' not found`, 'NOT_FOUND');
    }
    res.json({ data: article });
  } catch (err) {
    next(err);
  }
}

export function create(req: Request, res: Response, next: NextFunction): void {
  if (env.DEPURACION === 1) {
    console.log('[4] articlesController.create', req.requestId);
  }

  try {
    const { title, description } = req.body;
    if (!title || typeof title !== 'string') {
      throw new AppError(
        400,
        'Missing required field: title',
        'BAD_REQUEST');
    }
    // Solo rechazamos la cadena exacta "ERROR", antes de guardar el artículo.
    if (description === 'ERROR') {
      throw new AppErrorDescription(
        400,
        'Title must not contain ERROR',
        'INVALID_TITLE',
      );
    }
    if (title === "PROHIBIDO") {
      throw new AppErrorTitle(
        400,
        'Description must not contain PROHIBIDO',
        'INVALID_DESCRIPTION',
      );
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
  } catch (err) {
    next(err);
  }
}

export function update(req: Request, res: Response, next: NextFunction): void {
  try {
    const { title, description } = req.body;
    const article = articlesService.update(String(req.params.articleId), { title, description });
    if (!article) {
      throw new AppError(404, `Article with id '${req.params.articleId}' not found`, 'NOT_FOUND');
    }
    res.json({ data: article });
  } catch (err) {
    next(err);
  }
}

// La compilación fallará porque la función está incompleta.
// export function prueba( {


// TypeScript detectará que estás intentando guardar un texto (string) en una variable que debería ser un número
// let edad: number = "veinte";

// Si tu configuración de ESLint tiene activada la regla de variables no utilizadas, aparecerá un aviso o error parecido a:
// const nombre = "Nestor";
