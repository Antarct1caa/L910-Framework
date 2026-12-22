import createApp from './framework/index.js';

const PORT = process.env.PORT || 3000;
const app = createApp();

app.listen(PORT, (error) => {
  if (error) {
    console.error(`Не удалось запустить сервер: ${error.message}`);
    process.exitCode = 1;
    return;
  }
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});
