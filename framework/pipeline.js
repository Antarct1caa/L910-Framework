// Выполняет функции из stack по очереди.
// Обычная middleware: (req, res, next). Обработчик ошибок: (error, req, res, next).
// done вызывается, когда цепочка закончилась.
export function runChain(stack, req, res, done) {
  let index = 0;

  const dispatch = (error) => {
    while (index < stack.length) {
      const fn = stack[index++];
      const handlesErrors = fn.length === 4;

      // Есть ошибка: ищем обработчик ошибок. Нет ошибки: пропускаем его.
      if (handlesErrors !== Boolean(error)) continue;

      return call(fn, error);
    }

    done(error);
  };

  const call = (fn, error) => {
    let called = false;

    // У каждого шага свой next, и сработать он может только один раз
    const next = (nextError) => {
      if (called) {
        console.error('Повторный вызов next()', nextError ?? '');
        return;
      }
      called = true;
      dispatch(nextError);
    };

    // throw undefined не должен превратиться в "ошибки нет"
    const fail = (reason) => next(reason || new Error('Неизвестная ошибка'));

    try {
      const result = error ? fn(error, req, res, next) : fn(req, res, next);
      // async-функция вернула промис: ловим его отклонение
      result?.then?.(undefined, fail);
    } catch (thrown) {
      fail(thrown);
    }
  };

  dispatch();
}

// Последний рубеж: отвечает, если никто не ответил раньше
export function finalHandler(error, req, res) {
  const failure = error ?? { status: 404, message: 'Маршрут не найден' };
  const valid = Number.isInteger(failure.status) && failure.status >= 400 && failure.status <= 599;
  const status = valid ? failure.status : 500;

  if (status >= 500) console.error(error);

  // Ответ уже начат: статус поменять нельзя
  if (res.headersSent) {
    if (!res.writableEnded) res.destroy();
    return;
  }

  // Подробности внутренних ошибок клиенту не показываем
  const message = status >= 500 ? 'Внутренняя ошибка сервера' : failure.message;

  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({ error: { status, message } }));
}
