import createApp from './framework/index.js';

const PORT = process.env.PORT || 3000;
const app = createApp();

// Временный обработчик: показывает, что разобрал роутер.
// На этапе 5 его заменит настоящий CRUD.
const debug = (req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({ method: req.method, params: req.params, query: req.query }));
};

app.get('/medicines', debug);
app.get('/medicines/:id', debug);
app.post('/medicines', debug);
app.put('/medicines/:id', debug);
app.patch('/medicines/:id', debug);
app.delete('/medicines/:id', debug);

app.listen(PORT, (error) => {
  if (error) {
    console.error(`Не удалось запустить сервер: ${error.message}`);
    process.exitCode = 1;
    return;
  }
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});
