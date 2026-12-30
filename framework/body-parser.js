import { HttpError } from './errors.js';

export function bodyParser({ limit = 1024 * 1024 } = {}) {
  return async (req, res, next) => {
    const raw = await readBody(req, limit);
    req.body = {};

    if (raw.length === 0) return next();

    const type = (req.headers['content-type'] ?? '').split(';')[0].trim().toLowerCase();
    if (type !== 'application/json') {
      throw new HttpError(415, 'Поддерживается только Content-Type: application/json');
    }

    try {
      req.body = JSON.parse(raw.toString('utf8'));
    } catch {
      throw new HttpError(400, 'Некорректный JSON в теле запроса');
    }

    next();
  };
}

async function readBody(req, limit) {
  const chunks = [];
  let size = 0;

  try {
    for await (const chunk of req) {
      size += chunk.length;
      if (size <= limit) chunks.push(chunk);
    }
  } catch {
    throw new HttpError(400, 'Передача тела запроса прервана');
  }

  if (size > limit) throw new HttpError(413, 'Тело запроса слишком большое');

  return Buffer.concat(chunks);
}
