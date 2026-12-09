// Services layer: business logic and data. Plain TypeScript — it never
// imports Express nor touches req/res/next, so it can be tested without HTTP.

import { randomUUID } from 'node:crypto';
import { AppErrorDescription } from '../errors/AppErrorDescription.js';

export interface Article {
  id: string;
  title: string;
  description: string;
  createdAt: string;
}

export interface ArticleChanges {
  title?: string;
  description?: string;
}

// The in-memory array now lives here, not in the routes.
const articles: Article[] = [];

export function list(page: number, limit: number, sinDescripcion: boolean = false, titulo: string = "") {
  // Sin filtro, conservamos el listado habitual de todos los artículos.
  let filteredArticles = articles;

  // Filtramos por titulo si se ha enviado
  if (titulo !== '') {
    filteredArticles = filteredArticles.filter((article) =>
      article.title.toLowerCase().includes(titulo.toLowerCase()),
    );
  }
  // Filtramos los articulos sin descripcion si esta activado
  if (sinDescripcion) {
    filteredArticles = articles.filter(
      (article) => article.description === 'Sin descripción',
    );
  }

  // Calculamos el total antes de paginar
  const total = filteredArticles.length;
  // Calculamos desde que posicion empezamos
  const start = (page - 1) * limit;
  return {
    data: filteredArticles.slice(start, start + limit),
    pagination: { page, limit, total: filteredArticles.length },
  };
}

export function getById(id: string): Article | undefined {
  return articles.find((article) => article.id === id);
}

export function create(title: string, description: string): Article {
  const article: Article = {
    id: randomUUID(),
    title,
    description,
    createdAt: new Date().toISOString(),
  };
  articles.push(article);
  return article;
}



export function update(id: string, changes: ArticleChanges): Article | undefined {

  // Buscamos el articulo por su ID
  const article = getById(id);

  // Si no existe, devolvemos undefined
  if (!article) {
    return undefined;
  }

  // Comprobamos que la descripcion sea una cadena de texto
  if (changes.description !== undefined && typeof changes.description !== "string") {
    return undefined;
  }

  // Comprobamos si la descripcion contiene la palabra ERROR
  if (changes.description === "ERROR") {
    throw new AppErrorDescription(
      400,
      'Description must not contain ERROR',
      'INVALID_Descriptcion',
    );
  }

  // Si se ha enviado un titulo, lo modificamos
  if (changes.title !== undefined) {
    article.title = changes.title;
  }

  // Si se ha enviado una descripcion, comprobamos su contenido
  if (changes.description !== undefined) {

    // Si esta vacia o solo contiene espacios, guardamos VACIO
    if (changes.description.trim() === "") {
      article.description = "VACIO";
    } else {
      // Si tiene contenido, guardamos la descripcion recibida
      article.description = changes.description;
    }
  }

  // Devolvemos el articulo actualizado
  return article;
}

