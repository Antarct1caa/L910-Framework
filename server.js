
import createApp, { bodyParser } from './framework/index.js';
import library from './variants/library/routes.js';
import pharmacy from './variants/pharmacy/routes.js';
import circus from './variants/circus/routes.js';
const PORT = process.env.PORT || 3000;
const app = createApp();

app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    console.log(`${req.method} ${req.url} ${res.statusCode} ${Date.now() - start}ms`);
  });
  next();
});

app.use(bodyParser());

circus(app);
library(app);
pharmacy(app);
app.listen(PORT, (error) => {
  if (error) {
    console.error(`Не удалось запустить сервер: ${error.message}`);
    process.exitCode = 1;
    return;
  }
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});
