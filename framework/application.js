import http from 'node:http';
import { Router } from './router.js';
import { runChain, finalHandler } from './pipeline.js';
import { HttpError } from './errors.js';
import { extendResponse } from './response.js';

export class Application {
  router = new Router();
  middlewares = [];
  errorHandlers = [];

  // Функция с 4 аргументами считается обработчиком ошибок
  use(...fns) {
    for (const fn of fns) {
      (fn.length === 4 ? this.errorHandlers : this.middlewares).push(fn);
    }
  }

  get(path, ...handlers) { this.router.add('GET', path, handlers); }
  post(path, ...handlers) { this.router.add('POST', path, handlers); }
  put(path, ...handlers) { this.router.add('PUT', path, handlers); }
  patch(path, ...handlers) { this.router.add('PATCH', path, handlers); }
  delete(path, ...handlers) { this.router.add('DELETE', path, handlers); }

  // Запускает HTTP-сервер. handler вызывается, когда порт открыт,
  // а если открыть его не удалось, получает объект ошибки.
  listen(port, handler) {
    const server = http.createServer((req, res) => this.handle(req, res));

    const onError = (error) => {
      if (!handler) throw error;
      handler(error);
    };

    server.once('error', onError);
    server.listen(port, () => {
      server.off('error', onError);
      handler?.();
    });

    return server;
  }

  // Вызывается на каждый запрос.
  // Порядок: общие middleware -> маршрут -> обработчики ошибок.
  handle(req, res) {
    extendResponse(res);

    const { pathname, query } = parseUrl(req.url);
    req.query = query;

    const routing = (req, res, next) => {
      let route;

      try {
        route = this.router.find(req.method, pathname);
      } catch (error) {
        // decodeURIComponent бросает URIError на строках вроде '%zz'
        if (!(error instanceof URIError)) throw error;
        throw new HttpError(400, 'Некорректный URL');
      }

      if (!route) {
        throw new HttpError(404, `Маршрут не найден: ${req.method} ${pathname}`);
      }

      req.params = route.params;
      runChain(route.handlers, req, res, next);
    };

    const stack = [...this.middlewares, routing, ...this.errorHandlers];
    runChain(stack, req, res, (error) => finalHandler(error, req, res));
  }
}

// '/a?x=1&x=2' -> { pathname: '/a', query: { x: ['1', '2'] } }
function parseUrl(url) {
  const mark = url.indexOf('?');
  const pathname = mark === -1 ? url : url.slice(0, mark);
  const search = new URLSearchParams(mark === -1 ? '' : url.slice(mark + 1));

  const query = Object.fromEntries(
    [...new Set(search.keys())].map((key) => {
      const values = search.getAll(key);
      return [key, values.length > 1 ? values : values[0]];
    }),
  );

  return { pathname, query };
}
