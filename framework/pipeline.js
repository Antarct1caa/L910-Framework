
export function runChain(stack, req, res, done) {
  let index = 0;

  const dispatch = (error) => {
    while (index < stack.length) {
      const fn = stack[index++];
      const handlesErrors = fn.length === 4;

      if (handlesErrors !== Boolean(error)) continue;

      return call(fn, error);
    }

    done(error);
  };

  const call = (fn, error) => {
    let called = false;

    const next = (nextError) => {
      if (called) {
        console.error('Повторный вызов next()', nextError ?? '');
        return;
      }
      called = true;
      dispatch(nextError);
    };

    const fail = (reason) => next(reason || new Error('Неизвестная ошибка'));

    try {
      const result = error ? fn(error, req, res, next) : fn(req, res, next);
      result?.then?.(undefined, fail);
    } catch (thrown) {
      fail(thrown);
    }
  };

  dispatch();
}

export function finalHandler(error, req, res) {
  const failure = error ?? { status: 404, message: 'Маршрут не найден' };
  const valid = Number.isInteger(failure.status) && failure.status >= 400 && failure.status <= 599;
  const status = valid ? failure.status : 500;

  if (status >= 500) console.error(error);

  if (res.headersSent) {
    if (!res.writableEnded) res.destroy();
    return;
  }

  const message = status >= 500 ? 'Внутренняя ошибка сервера' : failure.message;

  res.status(status).json({ error: { status, message } });
}
