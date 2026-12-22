import createApp from './framework/index.js';
import { HttpError } from './framework/errors.js';

const PORT = process.env.PORT || 3000;
const app = createApp();

// Общая middleware: пишет в консоль каждый запрос после отправки ответа
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    console.log(`${req.method} ${req.url} ${res.statusCode} ${Date.now() - start}ms`);
  });
  next();
});

// Middleware конкретного маршрута: id должен быть числом
const checkId = (req, res, next) => {
  if (!/^\d+$/.test(req.params.id)) {
    return next(new HttpError(400, 'id должен быть целым числом'));
  }
  next();
};

// Временный обработчик, на этапе 5 его заменит CRUD
const debug = (req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({ method: req.method, params: req.params, query: req.query }));
};

app.get('/medicines', debug);
app.get('/medicines/:id', checkId, debug);
app.post('/medicines', debug);
app.put('/medicines/:id', checkId, debug);
app.patch('/medicines/:id', checkId, debug);
app.delete('/medicines/:id', checkId, debug);

// Временные маршруты для проверки ошибок, удалим на этапе 5
app.get('/error', () => {
  throw new Error('Синхронная ошибка');
});
app.get('/async-error', async () => {
  throw new Error('Асинхронная ошибка');
});

app.listen(PORT, (error) => {
  if (error) {
    console.error(`Не удалось запустить сервер: ${error.message}`);
    process.exitCode = 1;
    return;
  }
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});
