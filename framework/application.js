import http from 'node:http';

export class Application {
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

  // Вызывается на каждый запрос. Пока это заглушка, на этапе 2 здесь будет роутер.
  handle(req, res) {
    const body = `Фреймворк работает: ${req.method} ${req.url}\n`;

    res.writeHead(200, {
      'Content-Type': 'text/plain; charset=utf-8',
      'Content-Length': Buffer.byteLength(body),
    });
    res.end(body);
  }
}
