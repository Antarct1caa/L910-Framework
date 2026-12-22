import http from 'node:http';
import { Router } from './router.js';

export class Application {
  router = new Router();

  get(path, handler) { this.router.add('GET', path, handler); }
  post(path, handler) { this.router.add('POST', path, handler); }
  put(path, handler) { this.router.add('PUT', path, handler); }
  patch(path, handler) { this.router.add('PATCH', path, handler); }
  delete(path, handler) { this.router.add('DELETE', path, handler); }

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

  // Вызывается на каждый запрос: разбирает URL и ищет маршрут
  handle(req, res) {
    const { pathname, query } = parseUrl(req.url);
    let route;

    try {
      route = this.router.find(req.method, pathname);
    } catch (error) {
      // decodeURIComponent бросает URIError на строках вроде '%zz'
      if (!(error instanceof URIError)) throw error;
      return sendText(res, 400, 'Некорректный URL\n');
    }

    if (!route) {
      return sendText(res, 404, `Маршрут не найден: ${req.method} ${pathname}\n`);
    }

    req.params = route.params;
    req.query = query;
    route.handler(req, res);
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

function sendText(res, status, text) {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(text);
}
